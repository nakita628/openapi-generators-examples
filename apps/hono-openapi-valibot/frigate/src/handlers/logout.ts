import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const logoutHandler = new Hono().get(
  '/logout',
  describeRoute({
    tags: ['Auth'],
    summary: 'Logout user',
    description:
      '**Access:** Public — no authentication required.\n\nLogs out the current user by clearing the session cookie. After logout, subsequent requests will require re-authentication.',
    operationId: 'logout_logout_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
    security: [],
  }),
  (c) => { throw new Error('Not implemented') },
)
