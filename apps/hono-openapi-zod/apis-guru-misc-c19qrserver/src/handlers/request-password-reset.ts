import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RequestPasswordResetResponseSchema, UnauthorizedResponse } from '../components'

export const requestPasswordResetHandler = new Hono().post(
  '/requestPasswordReset',
  describeRoute({
    description:
      "The admin should run this on behalf of a user who forgot their password.  The API will generate a password reset code which the admin should then provide to the user. The user can use their client to reset their password. Normally the password reset code is mailed to the user, but I didn't want to do this in this case because I didn't want to  introduce the complicated dependency of having an SMTP server just for this purpose. Doing it this way makes it easy for people to adopt this  API.\n",
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(RequestPasswordResetResponseSchema) } },
        description: 'Success',
      },
      '401': UnauthorizedResponse,
    },
    summary: 'Used for requesting a password reset code',
    tags: ['Passwords'],
  }),
  validator(
    'json',
    z.object({
      email: z
        .string()
        .meta({
          description: 'The user whose password you want to reset',
          examples: ['user@example.com'],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
