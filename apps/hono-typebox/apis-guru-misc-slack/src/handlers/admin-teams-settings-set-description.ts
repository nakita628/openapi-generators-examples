import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminTeamsSettingsSetDescriptionHandler = new Hono().post(
  '/admin.teams.settings.setDescription',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      description: Type.String({ description: 'The new description for the workspace.' }),
      team_id: Type.String({ description: 'ID for the workspace to set the description for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
