import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminAppsRestrictHandler = new Hono().post(
  '/admin.apps.restrict',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        app_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The id of the app to restrict.' }),
        ),
        request_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The id of the request to restrict.' }),
        ),
        team_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
