import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenerateTemporaryTableCredentialSchema, TemporaryCredentialsSchema } from '../components'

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

export const temporaryTableCredentialsHandler = new Hono().post(
  '/temporary-table-credentials',
  describeRoute({
    operationId: 'generateTemporaryTableCredentials',
    tags: ['TemporaryCredentials'],
    summary: 'Generate temporary table credentials.',
    responses: {
      '200': {
        description: 'Successful response',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TemporaryCredentialsSchema)) },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(GenerateTemporaryTableCredentialSchema)),
  (c) => { throw new Error('Not implemented') },
)
