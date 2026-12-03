import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminTeamsSettingsSetDescriptionHandler = new Hono().post(
  '/admin.teams.settings.setDescription',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      description: type('string').describe('The new description for the workspace.'),
      team_id: type('string').describe('ID for the workspace to set the description for.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
