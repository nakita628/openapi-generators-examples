import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorMessageSchema } from '../components'

export const anythingHandler = new Hono().get(
  '/anything',
  describeRoute({
    responses: {
      '200': { description: 'OK' },
      '404': {
        description: 'Not found',
        content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
