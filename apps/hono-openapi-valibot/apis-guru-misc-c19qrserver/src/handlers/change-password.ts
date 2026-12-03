import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        old_password: v.pipe(
          v.string(),
          v.description('The old (current) password'),
          v.metadata({ examples: ['hunter3'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('The new password'),
          v.metadata({ examples: ['hunter4'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
