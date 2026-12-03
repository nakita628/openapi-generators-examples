import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const billingHandler = new Hono().get(
  '/billing',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List global billing detail',
    tags: ['billing'],
  }),
  (c) => { throw new Error('Not implemented') },
)
