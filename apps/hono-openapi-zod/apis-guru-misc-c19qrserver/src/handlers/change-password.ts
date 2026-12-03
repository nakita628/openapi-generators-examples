import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnauthorizedResponse } from '../components'

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  describeRoute({
    description: 'Pass in your old password and your new password',
    responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
    summary: 'Used for changing your password',
    tags: ['Passwords'],
  }),
  validator(
    'json',
    z.object({
      old_password: z
        .string()
        .meta({ description: 'The old (current) password', examples: ['hunter3'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'The new password', examples: ['hunter4'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
