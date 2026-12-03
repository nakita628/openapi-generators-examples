import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listsHandler = new Hono()
  .get(
    '/lists',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
        order_by: z.enum(['a-z', 'release-year', 'date-added']).exactOptional(),
        item_type: z
          .enum([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ])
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
    '/lists/:id',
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
        order_by: z.enum(['a-z', 'release-year', 'date-added']).exactOptional(),
        param: z.string().exactOptional(),
        item_type: z
          .enum([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ])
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
