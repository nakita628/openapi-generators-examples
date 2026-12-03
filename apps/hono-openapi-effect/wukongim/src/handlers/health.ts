import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: 'Health Check',
    description: 'Check the health status of the WuKongIM server and cluster',
    tags: ['System'],
    responses: {
      '200': {
        description: 'Server is healthy',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  status: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '500': {
        description: 'Server is unhealthy',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  status: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['error'] }),
                  ),
                  message: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Cluster status check failed'] }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
