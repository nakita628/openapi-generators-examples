import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const test2Handler = new Hono().get(
  '/test2',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  (c) => { throw new Error('Not implemented') },
)
