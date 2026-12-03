import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminTeamsSettingsSetNameHandler = new Hono().post(
  '/admin.teams.settings.setName',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The new name of the workspace.' }),
        team_id: Schema.String.annotate({
          description: 'ID for the workspace to set the name for.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
