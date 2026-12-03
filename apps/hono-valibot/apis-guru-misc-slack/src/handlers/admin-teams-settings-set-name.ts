import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminTeamsSettingsSetNameHandler = new Hono().post(
  '/admin.teams.settings.setName',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      name: v.pipe(v.string(), v.description('The new name of the workspace.')),
      team_id: v.pipe(v.string(), v.description('ID for the workspace to set the name for.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
