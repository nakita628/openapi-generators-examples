import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminTeamsSettingsSetDescriptionHandler = new Hono().post(
  '/admin.teams.settings.setDescription',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      description: v.pipe(v.string(), v.description('The new description for the workspace.')),
      team_id: v.pipe(
        v.string(),
        v.description('ID for the workspace to set the description for.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
