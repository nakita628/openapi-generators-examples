import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: 'Service healthcheck.',
    description: 'Ping this endpoint to receive information about the health of the service.',
    tags: ['general'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description: 'Service is healthy.\n',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  version: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['v2.40.1'] }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['GoTrue'] }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['GoTrue is a user registration and authentication API'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '500': { description: 'Service is not healthy. Retriable with exponential backoff.\n' },
      '502': {
        description: 'Service is not healthy: infrastructure issue. Usually not retriable.\n',
      },
      '503': {
        description:
          'Service is not healthy: infrastrucutre issue. Retriable with exponential backoff.\n',
      },
      '504': {
        description:
          'Service is not healthy: request timed out. Retriable with exponential backoff.\n',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
