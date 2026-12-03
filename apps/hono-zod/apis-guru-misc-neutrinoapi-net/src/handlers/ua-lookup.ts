import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  sValidator(
    'query',
    z.object({
      ua: z.string(),
      'ua-version': z.string().exactOptional(),
      'ua-platform': z.string().exactOptional(),
      'ua-platform-version': z.string().exactOptional(),
      'ua-mobile': z.string().exactOptional(),
      'device-model': z.string().exactOptional(),
      'device-brand': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
