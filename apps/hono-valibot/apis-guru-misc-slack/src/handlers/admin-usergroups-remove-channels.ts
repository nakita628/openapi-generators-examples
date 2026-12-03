import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsergroupsRemoveChannelsHandler = new Hono().post(
  '/admin.usergroups.removeChannels',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_ids: v.pipe(v.string(), v.description('Comma-separated string of channel IDs')),
      usergroup_id: v.pipe(v.string(), v.description('ID of the IDP Group')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
