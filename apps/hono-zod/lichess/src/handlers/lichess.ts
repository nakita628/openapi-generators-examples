import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VariantKeySchema, SpeedSchema } from '../components'

export const lichessHandler = new Hono().get(
  '/lichess',
  sValidator(
    'query',
    z.object({
      variant: VariantKeySchema.default('standard').exactOptional(),
      fen: z.string().exactOptional(),
      play: z.string().default('').exactOptional(),
      speeds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SpeedSchema),
        )
        .exactOptional(),
      ratings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([
                z.literal(0),
                z.literal(1000),
                z.literal(1200),
                z.literal(1400),
                z.literal(1600),
                z.literal(1800),
                z.literal(2000),
                z.literal(2200),
                z.literal(2500),
              ]),
            ),
          ),
        )
        .exactOptional(),
      since: z.string().default('1952-01').exactOptional(),
      until: z.string().default('3000-12').exactOptional(),
      moves: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(12)
        .exactOptional(),
      topGames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(4),
        )
        .default(4)
        .exactOptional(),
      recentGames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(4),
        )
        .default(4)
        .exactOptional(),
      history: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
