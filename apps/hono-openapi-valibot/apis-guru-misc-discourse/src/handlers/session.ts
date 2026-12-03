import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  describeRoute({
    operationId: 'sendPasswordResetEmail',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.strictObject({ success: v.string(), user_found: v.boolean() })),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Send password reset email',
    tags: ['Users'],
  }),
  validator('json', v.strictObject({ login: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
