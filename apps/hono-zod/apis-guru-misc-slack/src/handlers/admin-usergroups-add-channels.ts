import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsergroupsAddChannelsHandler = new Hono().post(
  '/admin.usergroups.addChannels',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel_ids: z.string().meta({ description: 'Comma separated string of channel IDs.' }),
      team_id: z
        .string()
        .meta({ description: 'The workspace to add default channels in.' })
        .exactOptional(),
      usergroup_id: z
        .string()
        .meta({ description: 'ID of the IDP group to add default channels for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
