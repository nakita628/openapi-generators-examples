import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminTeamsSettingsSetDefaultChannelsHandler = new Hono().post(
  '/admin.teams.settings.setDefaultChannels',
  sValidator(
    'form',
    v.object({
      channel_ids: v.pipe(v.string(), v.description('An array of channel IDs.')),
      team_id: v.pipe(
        v.string(),
        v.description('ID for the workspace to set the default channel for.'),
      ),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `admin.teams:write`'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
