import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/extensions',
    sValidator(
      'query',
      z.object({
        extension_id: z.string().exactOptional(),
        type: z.literal('overview_v2').exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        ended_at: z.iso.datetime({ offset: true }).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/games',
    sValidator(
      'query',
      z.object({
        game_id: z.string().exactOptional(),
        type: z.literal('overview_v2').exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        ended_at: z.iso.datetime({ offset: true }).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
