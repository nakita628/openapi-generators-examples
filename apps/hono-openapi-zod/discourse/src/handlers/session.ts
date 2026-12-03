import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
            schema: resolver(z.strictObject({ success: z.string(), user_found: z.boolean() })),
          },
        },
      },
    },
  }),
  validator('json', z.strictObject({ login: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
