import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const ipAddressHandler = new Hono().get(
  '/ip-address',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    security: [],
    summary: 'Return the IP address from where your API request originated',
    tags: ['support'],
  }),
  (c) => { throw new Error('Not implemented') },
)
