import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsersSessionResetHandler = new Hono().post(
  '/admin.users.session.reset',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'mobile_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only expire mobile sessions (default: false)'),
      user_id: type('string').describe('The ID of the user to wipe sessions for'),
      'web_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only expire web sessions (default: false)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
