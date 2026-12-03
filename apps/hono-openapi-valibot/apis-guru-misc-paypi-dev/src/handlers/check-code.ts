import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  describeRoute({
    description:
      "Checks the user's emailed code is valid. \nIf this returns success=true, you can safely assume the user you are interacting with is the owner of that email address.\n",
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Invalid Code': { value: { message: 'Given code is not valid', success: false } },
              Success: { value: { message: 'email successfully verified', success: true } },
            },
            schema: resolver(v.partial(v.object({ message: v.string(), success: v.boolean() }))),
          },
        },
        description:
          'If success is true, the user has given the correct code. If not the code is incorrect. \\\nCheck the message for more information\n',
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
        description: '#### Invalid API key\n',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                message: v.optional(
                  v.string(),
                  'Number of tries exceeded, please request a new code',
                ),
                success: v.optional(v.boolean(), false),
              }),
            ),
          },
        },
        description:
          '#### Tries for this email exceeded. \nTo prevent abuse and brute forcing, we limit the number of checkCode requests for each email address to 20. \\\nThis means if more than 20 requests are made you will have to send another code to your user, this will reset the limit.\n',
      },
    },
    summary: 'Check verification code',
  }),
  validator(
    'json',
    v.object({
      code: v.optional(v.string(), '123456'),
      email: v.optional(v.string(), 'test@test.com'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
