import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const videosHandler = new Hono()
  .post(
    '/videos/clips',
    sValidator(
      'query',
      z.object({
        editor_id: z.string(),
        broadcaster_id: z.string(),
        vod_id: z.string(),
        vod_offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        title: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        user_id: z.string().exactOptional(),
        game_id: z.string().exactOptional(),
        language: z.string().exactOptional(),
        period: z.enum(['all', 'day', 'month', 'week']).exactOptional(),
        sort: z.enum(['time', 'trending', 'views']).exactOptional(),
        type: z.enum(['all', 'archive', 'highlight', 'upload']).exactOptional(),
        first: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
