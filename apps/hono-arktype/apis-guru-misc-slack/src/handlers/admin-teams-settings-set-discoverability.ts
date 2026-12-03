import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminTeamsSettingsSetDiscoverabilityHandler = new Hono().post(
  '/admin.teams.settings.setDiscoverability',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      discoverability: type('string').describe(
        "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
      ),
      team_id: type('string').describe('The ID of the workspace to set discoverability on.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
