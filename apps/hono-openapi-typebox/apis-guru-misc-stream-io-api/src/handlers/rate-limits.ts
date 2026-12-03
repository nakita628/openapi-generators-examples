import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APIErrorSchema, GetRateLimitsResponseSchema } from '../components'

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

export const rateLimitsHandler = new Hono().get(
  '/rate_limits',
  describeRoute({
    description: 'Get rate limits usage and quotas',
    operationId: 'GetRateLimits',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetRateLimitsResponseSchema)) },
        },
        description: 'Get Rate Limits Response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'Bad request',
      },
      '429': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'Too many requests',
        headers: {
          'X-RateLimit-Limit': {
            description: 'The number of allowed requests in the current period',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of remaining requests in the current period',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Reset': {
            description: 'Timestamp when number of requests will be reset',
            schema: { type: 'integer' },
          },
        },
      },
    },
    summary: 'Get rate limits',
    tags: ['Settings'],
  }),
  (c) => { throw new Error('Not implemented') },
)
