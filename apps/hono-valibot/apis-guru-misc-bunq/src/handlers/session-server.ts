import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SessionServerSchema } from '../components'

export const sessionServerHandler = new Hono().post(
  '/session-server',
  sValidator(
    'header',
    v.object({
      'cache-control': v.optional(v.string()),
      'user-agent': v.string(),
      'x-bunq-language': v.optional(v.string()),
      'x-bunq-region': v.optional(v.string()),
      'x-bunq-client-request-id': v.optional(v.string()),
      'x-bunq-geolocation': v.optional(v.string()),
      'x-bunq-client-authentication': v.string(),
    }),
  ),
  sValidator('json', SessionServerSchema),
  (c) => { throw new Error('Not implemented') },
)
