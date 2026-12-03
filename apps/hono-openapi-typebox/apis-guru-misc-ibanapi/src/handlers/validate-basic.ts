import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _422Schema,
  IBANResultBasicSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const validateBasicHandler = new Hono().get(
  '/validate-basic',
  describeRoute({
    description: 'Returns the basic validation results',
    operationId: 'validateIBANBasic',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(IBANResultBasicSchema)) },
        },
        description: 'Valid IBAN response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        description: 'Your balance is exhausted or bad request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        description: 'Package expired or account was blocked',
      },
      '403': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        description: 'Invalid API Key',
      },
      '422': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        description: 'API key is missing',
      },
    },
    security: [{ api_key_security: [] }],
    summary: 'Validate IBAN Basic',
    tags: ['IBANAPI'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ iban: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
