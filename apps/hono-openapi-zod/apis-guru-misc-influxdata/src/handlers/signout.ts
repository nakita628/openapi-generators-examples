import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
