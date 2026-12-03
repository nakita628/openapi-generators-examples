import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SandboxUserCompanySchema } from '../components'

export const sandboxUserCompanyHandler = new Hono().post(
  '/sandbox-user-company',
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
  sValidator('json', SandboxUserCompanySchema),
  (c) => { throw new Error('Not implemented') },
)
