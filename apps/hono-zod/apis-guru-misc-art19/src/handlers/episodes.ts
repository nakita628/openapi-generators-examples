import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const episodesHandler = new Hono()
  .get(
    '/episodes',
    sValidator(
      'query',
      z.object({
        'ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'page[number]': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        'page[size]': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        ),
        included_in_inventory_calendar: z.uuid().exactOptional(),
        month: z.string().exactOptional(),
        published: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        released_after: z.iso.datetime({ offset: true }).exactOptional(),
        released_before: z.iso.datetime({ offset: true }).exactOptional(),
        rss: z.stringbool().exactOptional(),
        season_id: z.uuid().exactOptional(),
        series_id: z.uuid().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'earliest_released_at',
                'released_at',
                'released_or_created_at',
                'sort_title',
                'title',
                'updated_at',
              ]),
            ),
          )
          .exactOptional(),
        year: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/episodes/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/episodes/:id/next_sibling',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ rss: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id/previous_sibling',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ rss: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
