import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsersAssignHandler = new Hono().post(
  '/admin.users.assign',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'channel_ids?': type('string').describe(
        'Comma separated values of channel IDs to add user in the new workspace.',
      ),
      'is_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('True if user should be added to the workspace as a guest.'),
      'is_ultra_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('True if user should be added to the workspace as a single-channel guest.'),
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to add to the workspace.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
