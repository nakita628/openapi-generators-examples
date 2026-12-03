import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RateLimitedSchema, LiveBalanceSchema } from '../components'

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

export const liveBalanceHandler = new Hono().get(
  '/live-balance',
  describeRoute({
    tags: ['organization'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(LiveBalanceSchema)) },
        },
      },
      '429': {
        description: '429',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RateLimitedSchema)) },
        },
      },
    },
    description: '[BETA] Returns the live-balance of the current organization.',
    summary: '[BETA] Retrieve the live-balance',
    operationId: 'get-live-balance',
  }),
  (c) => { throw new Error('Not implemented') },
)
