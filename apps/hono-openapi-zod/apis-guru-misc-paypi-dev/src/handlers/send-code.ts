import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  describeRoute({
    description:
      "This request send's a code to the given email address, which should be returned to check it is correct.",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                message: z.boolean().exactOptional(),
                success: z.boolean().default(true).exactOptional(),
              }),
            ),
          },
        },
        description: 'Success - Email sent',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                message: z.boolean().exactOptional(),
                success: z.boolean().default(false).exactOptional(),
              }),
            ),
          },
        },
        description: 'Invalid or incorrectly formatted email given',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                message: z.string().default('Authorization header value invalid').exactOptional(),
                success: z.boolean().default(false).exactOptional(),
              }),
            ),
          },
        },
        description: 'Invalid API key',
      },
    },
    summary: 'Send verification code',
  }),
  validator('json', z.object({ email: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
