import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AccountSchema, _403Response } from '../components'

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

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    description: 'Always returns JSON',
    operationId: 'account',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              remaining_api_calls: 200000,
              remaining_concurrency: 100,
              resets_at: 1617073667,
            },
            schema: resolver(toStandardSchemaV1(AccountSchema)),
          },
        },
        description: 'Success',
      },
      '403': _403Response,
    },
    summary: 'Information about your account calls quota',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
