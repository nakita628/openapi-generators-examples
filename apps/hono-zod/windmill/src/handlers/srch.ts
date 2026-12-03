import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const srchHandler = new Hono()
  .get(
    '/srch/w/:workspace/index/search/job',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        search_query: z.string(),
        pagination_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/search/service_logs',
    sValidator(
      'query',
      z.object({
        search_query: z.string(),
        mode: z.string(),
        worker_group: z.string().exactOptional(),
        hostname: z.string(),
        min_ts: z.iso.datetime({ offset: true }).exactOptional(),
        max_ts: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/search/count_service_logs',
    sValidator(
      'query',
      z.object({
        search_query: z.string(),
        min_ts: z.iso.datetime({ offset: true }).exactOptional(),
        max_ts: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/srch/index/storage/disk', (c) => { throw new Error('Not implemented') })
