import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminTeamsSettingsSetDescriptionHandler = new Hono().post(
  '/admin.teams.settings.setDescription',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        description: Schema.String.annotate({
          description: 'The new description for the workspace.',
        }),
        team_id: Schema.String.annotate({
          description: 'ID for the workspace to set the description for.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
