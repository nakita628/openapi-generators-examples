import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersProfileSetHandler = new Hono().post(
  '/users.profile.set',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of a single key to set. Usable only if `profile` is not passed.'),
        ),
        profile: v.pipe(
          v.string(),
          v.description(
            'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
          ),
        ),
        user: v.pipe(
          v.string(),
          v.description(
            'ID of user to change. This argument may only be specified by team admins on paid teams.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description('Value to set a single key to. Usable only if `profile` is not passed.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
