import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminTeamsSettingsSetNameHandler = new Hono().post(
  '/admin.teams.settings.setName',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      name: Type.String({ description: 'The new name of the workspace.' }),
      team_id: Type.String({ description: 'ID for the workspace to set the name for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
