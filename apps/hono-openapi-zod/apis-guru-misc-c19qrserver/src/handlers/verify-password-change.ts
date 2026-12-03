import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnauthorizedResponse } from '../components'

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  describeRoute({
    description:
      'Another endpoint will generate a password reset code for you. You should  use the client app to submit the reset code along with the new password to change your password.\n',
    responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
    summary: 'Used for resetting your password when you forgot it',
    tags: ['Passwords'],
  }),
  validator(
    'json',
    z.object({
      guid: z
        .string()
        .meta({
          description: 'The password reset code',
          examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
        })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'The new password', examples: ['hunter3'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
