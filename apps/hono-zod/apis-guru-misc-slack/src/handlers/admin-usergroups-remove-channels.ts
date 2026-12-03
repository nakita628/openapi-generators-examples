import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsergroupsRemoveChannelsHandler = new Hono().post(
  '/admin.usergroups.removeChannels',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel_ids: z.string().meta({ description: 'Comma-separated string of channel IDs' }),
      usergroup_id: z.string().meta({ description: 'ID of the IDP Group' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
