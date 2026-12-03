import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const mobileHandler = new Hono().get(
  '/mobile',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List mobile accounts',
    tags: ['mobile'],
  }),
  (c) => { throw new Error('Not implemented') },
)
