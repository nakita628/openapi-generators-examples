import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VariantKeySchema, SpeedSchema } from '../components'

export const playerHandler = new Hono().get(
  '/player',
  sValidator(
    'query',
    z.object({
      player: z.string(),
      color: z.enum(['white', 'black']),
      variant: VariantKeySchema.default('standard').exactOptional(),
      fen: z.string().exactOptional(),
      play: z.string().default('').exactOptional(),
      speeds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SpeedSchema),
        )
        .exactOptional(),
      modes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['casual', 'rated'])),
        )
        .exactOptional(),
      since: z.string().default('1952-01').exactOptional(),
      until: z.string().default('3000-12').exactOptional(),
      moves: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      recentGames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(8),
        )
        .default(8)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
