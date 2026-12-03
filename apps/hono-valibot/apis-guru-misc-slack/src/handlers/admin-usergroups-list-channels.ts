import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsergroupsListChannelsHandler = new Hono().get(
  '/admin.usergroups.listChannels',
  sValidator(
    'query',
    v.object({
      usergroup_id: v.string(),
      team_id: v.optional(v.string()),
      include_num_members: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
