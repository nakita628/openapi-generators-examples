import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AccountCredentialsSchema, ApiErrorSchema } from '../components'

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

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description: 'ID4i API Login',
    operationId: 'login',
    responses: {
      '200': { description: 'OK' },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Unauthorized',
      },
    },
    tags: ['Accounts'],
  }),
  validator('json', toStandardSchemaV1(AccountCredentialsSchema)),
  (c) => { throw new Error('Not implemented') },
)
