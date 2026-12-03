import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  version: v.pipe(v.string(), v.metadata({ examples: ['v2.40.1'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['GoTrue'] })),
                  description: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['GoTrue is a user registration and authentication API'],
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
