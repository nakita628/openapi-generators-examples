import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const signinHandler = new Hono().post(
  '/signin',
  describeRoute({
    operationId: 'PostSignin',
    responses: {
      '204': { description: 'Successfully authenticated' },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unauthorized access',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'user account is disabled',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unsuccessful authentication',
      },
    },
    security: [{ BasicAuth: [] }],
    summary: 'Exchange basic auth credentials for session',
  }),
  validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
