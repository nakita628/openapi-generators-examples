import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminTeamsSettingsSetDiscoverabilityHandler = new Hono().post(
  '/admin.teams.settings.setDiscoverability',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      discoverability: v.pipe(
        v.string(),
        v.description(
          "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
        ),
      ),
      team_id: v.pipe(
        v.string(),
        v.description('The ID of the workspace to set discoverability on.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
