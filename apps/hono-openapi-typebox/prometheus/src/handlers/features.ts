import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, FeaturesOutputBodySchema } from '../components'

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

export const featuresHandler = new Hono().get(
  '/features',
  describeRoute({
    tags: ['features'],
    summary: 'Get features',
    operationId: 'get-features',
    responses: {
      '200': {
        description: 'Feature flags retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FeaturesOutputBodySchema)),
            examples: {
              enabledFeatures: {
                summary: 'Enabled feature flags',
                value: { data: ['exemplar-storage', 'remote-write-receiver'], status: 'success' },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving features.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
            examples: {
              tsdbNotReady: {
                summary: 'TSDB not ready',
                value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
              },
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
