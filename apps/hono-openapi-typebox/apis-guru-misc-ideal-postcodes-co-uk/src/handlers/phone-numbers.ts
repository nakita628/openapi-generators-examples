import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeyParamSchema,
  BadRequestResponseSchema,
  PhoneNumberResponseSchema,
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

export const phoneNumbersHandler = new Hono().get(
  '/phone_numbers',
  describeRoute({
    description: 'Query for and validate phone numbers.\n',
    operationId: 'PhoneNumberValidation',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PhoneNumberResponseSchema)) },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
        },
        description: 'Bad Request',
      },
    },
    summary: 'Phone Number Validation',
    tags: ['Phone Numbers'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ api_key: ApiKeyParamSchema, query: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
