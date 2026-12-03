import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminTeamsSettingsInfoHandler = new Hono().get(
  '/admin.teams.settings.info',
  sValidator('query', v.object({ team_id: v.string() })),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
