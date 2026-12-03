import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sendsHandler = new Hono().get(
  '/sends/data_series',
  sValidator(
    'query',
    z.object({
      campaign_id: z
        .string()
        .meta({ examples: ['{{campaign_identifier}}'] })
        .exactOptional(),
      send_id: z
        .string()
        .meta({ examples: ['{{send_identifier}}'] })
        .exactOptional(),
      length: z
        .string()
        .meta({ examples: ['30'] })
        .exactOptional(),
      ending_at: z
        .string()
        .meta({ examples: ['2014-12-10T23:59:59-05:00'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
