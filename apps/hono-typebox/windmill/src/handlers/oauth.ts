import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .post(
    '/oauth/login_callback/:client_name',
    tbValidator('param', Type.Object({ client_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ code: Type.Optional(Type.String()), state: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_callback',
    tbValidator('json', Type.Object({ code: Type.String(), state: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_instance',
    tbValidator(
      'json',
      Type.Object({
        bot_token: Type.String({
          description: 'xoxb-... bot token obtained at api.slack.com/apps',
        }),
        team_id: Type.String(),
        team_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_callback/:client_name',
    tbValidator('param', Type.Object({ client_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        code: Type.String(),
        state: Type.String(),
        params: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/list_logins', (c) => { throw new Error('Not implemented') })
  .get('/oauth/list_connects', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth/get_connect/:client',
    tbValidator('param', Type.Object({ client: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/test_client_credentials',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'client name, the key of the entry in the instance OAuth setting',
        }),
        entry: Type.Object(
          {},
          { description: 'the entry as stored in the instance OAuth setting' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
