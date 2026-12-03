import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminTeamsSettingsSetIconHandler = new Hono().post(
  '/admin.teams.settings.setIcon',
  sValidator(
    'form',
    type({
      image_url: type('string').describe('Image URL for the icon'),
      team_id: type('string').describe('ID for the workspace to set the icon for.'),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
