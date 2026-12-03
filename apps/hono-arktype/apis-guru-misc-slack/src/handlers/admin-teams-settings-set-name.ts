import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminTeamsSettingsSetNameHandler = new Hono().post(
  '/admin.teams.settings.setName',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      name: type('string').describe('The new name of the workspace.'),
      team_id: type('string').describe('ID for the workspace to set the name for.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
