import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .post(
    '/oauth/login_callback/:client_name',
    sValidator('param', z.object({ client_name: z.string() })),
    sValidator(
      'json',
      z.object({ code: z.string().exactOptional(), state: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_callback',
    sValidator('json', z.object({ code: z.string(), state: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_instance',
    sValidator(
      'json',
      z.object({
        bot_token: z
          .string()
          .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
        team_id: z.string(),
        team_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_callback/:client_name',
    sValidator('param', z.object({ client_name: z.string() })),
    sValidator(
      'json',
      z.object({
        code: z.string(),
        state: z.string(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/list_logins', (c) => { throw new Error('Not implemented') })
  .get('/oauth/list_connects', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth/get_connect/:client',
    sValidator('param', z.object({ client: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/test_client_credentials',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'client name, the key of the entry in the instance OAuth setting' }),
        entry: z
          .object({})
          .meta({ description: 'the entry as stored in the instance OAuth setting' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
