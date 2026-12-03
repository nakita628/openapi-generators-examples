import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usergroupsUsersUpdateHandler = new Hono().post(
  '/usergroups.users.update',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include the number of users in the User Group.'),
      usergroup: type('string').describe('The encoded ID of the User Group to update.'),
      users: type('string').describe(
        'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
