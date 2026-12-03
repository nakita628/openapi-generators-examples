import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorSchema } from '../components'

export const readHandler = new Hono().post(
  '/read',
  describeRoute({
    tags: ['remote'],
    summary: 'Remote read endpoint',
    description:
      'Prometheus remote read endpoint for federated queries. Accepts and returns Protocol Buffer encoded data.',
    operationId: 'remoteRead',
    responses: {
      '204': { description: 'No Content' },
      default: {
        description: 'Error',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
