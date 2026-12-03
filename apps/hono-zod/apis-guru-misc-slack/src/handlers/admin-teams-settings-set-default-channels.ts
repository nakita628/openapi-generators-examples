import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminTeamsSettingsSetDefaultChannelsHandler = new Hono().post(
  '/admin.teams.settings.setDefaultChannels',
  sValidator(
    'form',
    z.object({
      channel_ids: z.string().meta({ description: 'An array of channel IDs.' }),
      team_id: z
        .string()
        .meta({ description: 'ID for the workspace to set the default channel for.' }),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
