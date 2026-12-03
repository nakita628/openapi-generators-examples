import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsersSessionResetHandler = new Hono().post(
  '/admin.users.session.reset',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      mobile_only: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Only expire mobile sessions (default: false)'),
        ),
      ),
      user_id: v.pipe(v.string(), v.description('The ID of the user to wipe sessions for')),
      web_only: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Only expire web sessions (default: false)'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
