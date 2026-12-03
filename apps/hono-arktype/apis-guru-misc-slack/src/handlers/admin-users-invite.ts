import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsersInviteHandler = new Hono().post(
  '/admin.users.invite',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel_ids: type('string').describe(
        'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
      ),
      'custom_message?': type('string').describe(
        'An optional message to send to the user in the invite email.',
      ),
      email: type('string').describe('The email address of the person to invite.'),
      'guest_expiration_ts?': type('string').describe(
        'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
      ),
      'is_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is this user a multi-channel guest user? (default: false)'),
      'is_ultra_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is this user a single channel guest user? (default: false)'),
      'real_name?': type('string').describe('Full name of the user.'),
      'resend?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
        ),
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
