import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'old_password?': type('string').describe('The old (current) password'),
      'password?': type('string').describe('The new password'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
