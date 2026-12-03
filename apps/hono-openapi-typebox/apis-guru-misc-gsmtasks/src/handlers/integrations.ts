import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IntegrationRequestSchema } from '../components'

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

export const integrationsHandler = new Hono().post(
  '/integrations/',
  describeRoute({
    operationId: 'integrations_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(IntegrationRequestSchema)),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(IntegrationRequestSchema)),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['integrations'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(IntegrationRequestSchema)),
  validator('form', toStandardSchemaV1(IntegrationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
