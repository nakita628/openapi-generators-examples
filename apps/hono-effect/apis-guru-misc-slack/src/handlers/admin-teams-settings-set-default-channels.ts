import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminTeamsSettingsSetDefaultChannelsHandler = new Hono().post(
  '/admin.teams.settings.setDefaultChannels',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_ids: Schema.String.annotate({ description: 'An array of channel IDs.' }),
        team_id: Schema.String.annotate({
          description: 'ID for the workspace to set the default channel for.',
        }),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `admin.teams:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
