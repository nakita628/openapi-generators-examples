import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HealthResponseSchema } from '../components'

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

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['Health'],
    summary: 'Get Health',
    description:
      'The health check endpoint enables you to periodically test the health of your Meilisearch instance.',
    operationId: 'get_health',
    responses: {
      '200': {
        description: 'Instance is healthy',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(HealthResponseSchema)),
            example: { status: 'available' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
