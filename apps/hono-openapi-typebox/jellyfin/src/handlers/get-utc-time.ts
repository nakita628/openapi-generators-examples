import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UtcTimeResponseSchema } from '../components'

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

export const getUtcTimeHandler = new Hono().get(
  '/GetUtcTime',
  describeRoute({
    tags: ['System'],
    summary: 'Gets the current UTC time.',
    operationId: 'GetUtcTime',
    responses: {
      '200': {
        description: 'Time returned.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UtcTimeResponseSchema)) },
          'application/json; profile="CamelCase"': {
            schema: resolver(toStandardSchemaV1(UtcTimeResponseSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(toStandardSchemaV1(UtcTimeResponseSchema)),
          },
        },
      },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
