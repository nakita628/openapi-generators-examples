import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsersAssignHandler = new Hono().post(
  '/admin.users.assign',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_ids: v.optional(
        v.pipe(
          v.string(),
          v.description('Comma separated values of channel IDs to add user in the new workspace.'),
        ),
      ),
      is_restricted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('True if user should be added to the workspace as a guest.'),
        ),
      ),
      is_ultra_restricted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('True if user should be added to the workspace as a single-channel guest.'),
        ),
      ),
      team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
      user_id: v.pipe(v.string(), v.description('The ID of the user to add to the workspace.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
