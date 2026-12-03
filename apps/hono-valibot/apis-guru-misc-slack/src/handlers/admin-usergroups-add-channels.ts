import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsergroupsAddChannelsHandler = new Hono().post(
  '/admin.usergroups.addChannels',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_ids: v.pipe(v.string(), v.description('Comma separated string of channel IDs.')),
      team_id: v.optional(
        v.pipe(v.string(), v.description('The workspace to add default channels in.')),
      ),
      usergroup_id: v.pipe(
        v.string(),
        v.description('ID of the IDP group to add default channels for.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
