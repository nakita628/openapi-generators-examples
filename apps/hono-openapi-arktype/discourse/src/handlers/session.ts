import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  describeRoute({
    summary: 'Send password reset email',
    tags: ['Users'],
    operationId: 'sendPasswordResetEmail',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(type({ success: 'string', user_found: 'boolean', '+': 'reject' })),
          },
        },
      },
    },
  }),
  validator('json', type({ login: 'string', '+': 'reject' })),
  (c) => { throw new Error('Not implemented') },
)
