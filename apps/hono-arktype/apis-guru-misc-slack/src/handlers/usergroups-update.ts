import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usergroupsUpdateHandler = new Hono().post(
  '/usergroups.update',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'channels?': type('string').describe(
        'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
      ),
      'description?': type('string').describe('A short description of the User Group.'),
      'handle?': type('string').describe(
        'A mention handle. Must be unique among channels, users and User Groups.',
      ),
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include the number of users in the User Group.'),
      'name?': type('string').describe(
        'A name for the User Group. Must be unique among User Groups.',
      ),
      usergroup: type('string').describe('The encoded ID of the User Group to update.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
