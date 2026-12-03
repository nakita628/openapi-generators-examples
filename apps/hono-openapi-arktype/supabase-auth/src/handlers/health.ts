import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({ 'version?': 'string', 'name?': 'string', 'description?': 'string' }),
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
