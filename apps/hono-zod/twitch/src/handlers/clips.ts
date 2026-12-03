import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clipsHandler = new Hono()
  .get(
    '/clips',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string().exactOptional(),
        game_id: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        ended_at: z.iso.datetime({ offset: true }).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
        is_featured: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clips',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        title: z.string().exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clips/downloads',
    sValidator(
      'query',
      z.object({
        editor_id: z.string(),
        broadcaster_id: z.string(),
        clip_id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
