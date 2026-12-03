import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const logoutHandler = new Hono().get(
  '/logout',
  describeRoute({ tags: ['Authentication'], responses: { '200': { description: 'OK' } } }),
  (c) => { throw new Error('Not implemented') },
)
