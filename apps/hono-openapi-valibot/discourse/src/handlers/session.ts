import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
            schema: resolver(v.strictObject({ success: v.string(), user_found: v.boolean() })),
          },
        },
      },
    },
  }),
  validator('json', v.strictObject({ login: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
