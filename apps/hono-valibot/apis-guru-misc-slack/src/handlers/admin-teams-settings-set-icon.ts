import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminTeamsSettingsSetIconHandler = new Hono().post(
  '/admin.teams.settings.setIcon',
  sValidator(
    'form',
    v.object({
      image_url: v.pipe(v.string(), v.description('Image URL for the icon')),
      team_id: v.pipe(v.string(), v.description('ID for the workspace to set the icon for.')),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `admin.teams:write`'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
