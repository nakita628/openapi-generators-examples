import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const testHandler = new Hono().get(
  '/test',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  (c) => { throw new Error('Not implemented') },
)
