import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const loggedoutHandler = new Hono().get(
  '/loggedout',
  describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
  (c) => { throw new Error('Not implemented') },
)
