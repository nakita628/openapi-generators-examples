import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ipBlocklistDownloadHandler = new Hono().get(
  '/ip-blocklist-download',
  sValidator(
    'query',
    z.object({
      format: z.string().default('csv').exactOptional(),
      'include-vpn': z.stringbool().default(false).exactOptional(),
      cidr: z.stringbool().default(false).exactOptional(),
      ip6: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
