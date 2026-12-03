import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                message: v.optional(v.boolean()),
                success: v.optional(v.boolean(), true),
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
              v.object({
                message: v.optional(v.boolean()),
                success: v.optional(v.boolean(), false),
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
              v.object({
                message: v.optional(v.string(), 'Authorization header value invalid'),
                success: v.optional(v.boolean(), false),
              }),
            ),
          },
        },
        description: 'Invalid API key',
      },
    },
    summary: 'Send verification code',
  }),
  validator('json', v.partial(v.object({ email: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
