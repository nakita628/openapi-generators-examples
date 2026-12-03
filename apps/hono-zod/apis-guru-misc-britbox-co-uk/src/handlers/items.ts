import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const itemsHandler = new Hono()
  .get(
    '/items/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        max_rating: z.string().exactOptional(),
        expand: z.enum(['all', 'children', 'ancestors', 'parent']).exactOptional(),
        select_season: z.enum(['first', 'latest']).exactOptional(),
        use_custom_id: z.stringbool().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/children',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(12)
          .exactOptional(),
        max_rating: z.string().exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/related',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(12)
          .exactOptional(),
        max_rating: z.string().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/videos',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        delivery: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['stream', 'progressive', 'download'])),
        ),
        resolution: z.enum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])),
          )
          .exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:itemId/next',
    sValidator('param', z.object({ itemId: z.string() })),
    sValidator(
      'query',
      z.object({
        max_rating: z.string().exactOptional(),
        expand: z.enum(['parent', 'ancestors']).exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        segments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
