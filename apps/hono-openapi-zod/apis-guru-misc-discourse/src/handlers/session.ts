import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  describeRoute({
    operationId: 'sendPasswordResetEmail',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.strictObject({ success: z.string(), user_found: z.boolean() })),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Send password reset email',
    tags: ['Users'],
  }),
  validator('json', z.strictObject({ login: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
