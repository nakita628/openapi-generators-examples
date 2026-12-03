import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SandboxUserPersonSchema } from '../components'

export const sandboxUserPersonHandler = new Hono().post(
  '/sandbox-user-person',
  sValidator(
    'header',
    z.object({
      'cache-control': z.string().exactOptional(),
      'user-agent': z.string(),
      'x-bunq-language': z.string().exactOptional(),
      'x-bunq-region': z.string().exactOptional(),
      'x-bunq-client-request-id': z.string().exactOptional(),
      'x-bunq-geolocation': z.string().exactOptional(),
      'x-bunq-client-authentication': z.string(),
    }),
  ),
  sValidator('json', SandboxUserPersonSchema),
  (c) => { throw new Error('Not implemented') },
)
