import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminTeamsSettingsSetIconHandler = new Hono().post(
  '/admin.teams.settings.setIcon',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        image_url: Schema.String.annotate({ description: 'Image URL for the icon' }),
        team_id: Schema.String.annotate({
          description: 'ID for the workspace to set the icon for.',
        }),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `admin.teams:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
