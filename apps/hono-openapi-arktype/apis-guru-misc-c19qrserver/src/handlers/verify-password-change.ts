import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'guid?': type('string').describe('The password reset code'),
      'password?': type('string').describe('The new password'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
