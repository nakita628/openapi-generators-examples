import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const logoutHandler = new Hono().get(
  '/logout',
  describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
  (c) => { throw new Error('Not implemented') },
)
