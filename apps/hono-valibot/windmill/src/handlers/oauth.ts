import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .post(
    '/oauth/login_callback/:client_name',
    sValidator('param', v.object({ client_name: v.string() })),
    sValidator('json', v.partial(v.object({ code: v.string(), state: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_callback',
    sValidator('json', v.object({ code: v.string(), state: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_instance',
    sValidator(
      'json',
      v.object({
        bot_token: v.pipe(
          v.string(),
          v.description('xoxb-... bot token obtained at api.slack.com/apps'),
        ),
        team_id: v.string(),
        team_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_callback/:client_name',
    sValidator('param', v.object({ client_name: v.string() })),
    sValidator(
      'json',
      v.object({
        code: v.string(),
        state: v.string(),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/list_logins', (c) => { throw new Error('Not implemented') })
  .get('/oauth/list_connects', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth/get_connect/:client',
    sValidator('param', v.object({ client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/test_client_credentials',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('client name, the key of the entry in the instance OAuth setting'),
        ),
        entry: v.pipe(
          v.object({}),
          v.description('the entry as stored in the instance OAuth setting'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
