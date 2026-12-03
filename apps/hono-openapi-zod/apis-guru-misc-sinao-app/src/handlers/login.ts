import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description:
      'User login by email and password. Used only on Sinao API. CloudAccounting API needs a different API key',
    operationId: 'auth.login',
    responses: {
      '200': { description: 'Successful Operation' },
      '401': { description: 'Invalid password' },
      '404': { description: 'Email address not found' },
      '422': { description: 'No password defined' },
    },
    summary: 'Login',
    tags: ['Authentication'],
  }),
  validator('query', z.object({ email: z.email(), password: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
