import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
            schema: resolver(
              z.object({
                message: z.string().exactOptional(),
                success: z.boolean().exactOptional(),
              }),
            ),
          },
        },
        description:
          'If success is true, the user has given the correct code. If not the code is incorrect. \\\nCheck the message for more information\n',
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
        description: '#### Invalid API key\n',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                message: z
                  .string()
                  .default('Number of tries exceeded, please request a new code')
                  .exactOptional(),
                success: z.boolean().default(false).exactOptional(),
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
    z.object({
      code: z.string().default('123456').exactOptional(),
      email: z.string().default('test@test.com').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
