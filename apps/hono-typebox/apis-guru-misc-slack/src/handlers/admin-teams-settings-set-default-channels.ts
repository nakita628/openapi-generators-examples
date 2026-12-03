import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminTeamsSettingsSetDefaultChannelsHandler = new Hono().post(
  '/admin.teams.settings.setDefaultChannels',
  tbValidator(
    'form',
    Type.Object({
      channel_ids: Type.String({ description: 'An array of channel IDs.' }),
      team_id: Type.String({ description: 'ID for the workspace to set the default channel for.' }),
      token: Type.String({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
