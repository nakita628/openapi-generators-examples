import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                version: z
                  .string()
                  .meta({ examples: ['v2.40.1'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['GoTrue'] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ examples: ['GoTrue is a user registration and authentication API'] })
                  .exactOptional(),
              }),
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
