import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .post(
    '/oauth/login_callback/:client_name',
    sValidator('param', type({ client_name: 'string' })),
    sValidator('json', type({ 'code?': 'string', 'state?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_callback',
    sValidator('json', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_instance',
    sValidator(
      'json',
      type({
        bot_token: type('string').describe('xoxb-... bot token obtained at api.slack.com/apps'),
        team_id: 'string',
        team_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_callback/:client_name',
    sValidator('param', type({ client_name: 'string' })),
    sValidator(
      'json',
      type({
        code: 'string',
        state: 'string',
        'params?': type({ '[string]': 'string' }).describe(
          "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/list_logins', (c) => { throw new Error('Not implemented') })
  .get('/oauth/list_connects', (c) => { throw new Error('Not implemented') })
  .get('/oauth/get_connect/:client', sValidator('param', type({ client: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/test_client_credentials',
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'client name, the key of the entry in the instance OAuth setting',
        ),
        entry: type({}).describe('the entry as stored in the instance OAuth setting'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
