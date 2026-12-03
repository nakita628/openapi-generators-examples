import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .post(
    '/oauth/login_callback/:client_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_callback',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String, state: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_instance',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bot_token: Schema.String.annotate({
            description: 'xoxb-... bot token obtained at api.slack.com/apps',
          }),
          team_id: Schema.String,
          team_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_callback/:client_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String,
          state: Schema.String,
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/list_logins', (c) => { throw new Error('Not implemented') })
  .get('/oauth/list_connects', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth/get_connect/:client',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/test_client_credentials',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'client name, the key of the entry in the instance OAuth setting',
          }),
          entry: Schema.Struct({}).annotate({
            description: 'the entry as stored in the instance OAuth setting',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
