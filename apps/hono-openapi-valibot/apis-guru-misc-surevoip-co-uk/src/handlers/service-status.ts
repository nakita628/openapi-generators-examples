import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const serviceStatusHandler = new Hono().get(
  '/service-status',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    security: [],
    summary: 'List all Service Status messages',
    tags: ['support'],
  }),
  (c) => { throw new Error('Not implemented') },
)
