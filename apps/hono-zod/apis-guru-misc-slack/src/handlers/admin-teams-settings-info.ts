import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminTeamsSettingsInfoHandler = new Hono().get(
  '/admin.teams.settings.info',
  sValidator('query', z.object({ team_id: z.string() })),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
