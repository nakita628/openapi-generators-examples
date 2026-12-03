import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { BridgeInfoSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    responses: {
      '200': {
        description: 'Information about HTTP Bridge instance.',
        content: { 'application/json': { schema: resolver(BridgeInfoSchema) } },
      },
    },
    operationId: 'info',
    description: 'Retrieves information about the HTTP Bridge instance, in JSON format.',
  }),
  (c) => { throw new Error('Not implemented') },
)
