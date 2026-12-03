import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthzHandler = new Hono().get(
  '/healthz',
  describeRoute({
    summary: 'Quick health check',
    responses: {
      '200': {
        description: 'Service is healthy',
        content: {
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
            ),
          },
        },
      },
      '503': { description: 'Dependencies unavailable' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
