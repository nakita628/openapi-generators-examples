import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, FeaturesOutputBodySchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(FeaturesOutputBodySchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
