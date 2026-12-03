import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sentineloneDevicesHandler = new Hono()
  .get(
    '/sentinelone_devices',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentinelone_devices/:sentinelone_agent',
    sValidator('param', z.object({ sentinelone_agent: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
