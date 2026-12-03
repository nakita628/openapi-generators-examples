import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminTeamsSettingsSetIconHandler = new Hono().post(
  '/admin.teams.settings.setIcon',
  tbValidator(
    'form',
    Type.Object({
      image_url: Type.String({ description: 'Image URL for the icon' }),
      team_id: Type.String({ description: 'ID for the workspace to set the icon for.' }),
      token: Type.String({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
