import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usergroupsUsersUpdateHandler = new Hono().post(
  '/usergroups.users.update',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      include_count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Include the number of users in the User Group.'),
        ),
      ),
      usergroup: v.pipe(v.string(), v.description('The encoded ID of the User Group to update.')),
      users: v.pipe(
        v.string(),
        v.description(
          'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
