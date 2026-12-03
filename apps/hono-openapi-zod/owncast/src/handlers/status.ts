import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { StatusSchema } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    summary: 'Get the status of the server',
    operationId: 'GetStatus',
    tags: ['Internal'],
    responses: {
      '200': {
        description: 'Successful response',
        content: { 'application/json': { schema: resolver(StatusSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
