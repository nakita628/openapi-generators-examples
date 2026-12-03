import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema } from '../components'

export const signoutHandler = new Hono().post(
  '/signout',
  describeRoute({
    operationId: 'PostSignout',
    responses: {
      '204': { description: 'Session successfully expired' },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unauthorized access',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unsuccessful session expiry',
      },
    },
    summary: 'Expire the current session',
  }),
  validator('header', type({ 'zap-trace-span?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
