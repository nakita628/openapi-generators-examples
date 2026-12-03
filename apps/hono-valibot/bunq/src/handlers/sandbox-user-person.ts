import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SandboxUserPersonSchema } from '../components'

export const sandboxUserPersonHandler = new Hono().post(
  '/sandbox-user-person',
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
  sValidator('json', SandboxUserPersonSchema),
  (c) => { throw new Error('Not implemented') },
)
