import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersProfileSetHandler = new Hono().post(
  '/users.profile.set',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'name?': type('string').describe(
        'Name of a single key to set. Usable only if `profile` is not passed.',
      ),
      'profile?': type('string').describe(
        'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
      ),
      'user?': type('string').describe(
        'ID of user to change. This argument may only be specified by team admins on paid teams.',
      ),
      'value?': type('string').describe(
        'Value to set a single key to. Usable only if `profile` is not passed.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
