import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const logoutHandler = new Hono().post(
  '/logout',
  describeRoute({
    description: 'Log the user out (Invalidate the token)',
    operationId: 'auth.logout',
    responses: { '200': { description: 'Success' } },
    security: [{}],
    summary: 'Logout',
    tags: ['hidden'],
  }),
  (c) => { throw new Error('Not implemented') },
)
