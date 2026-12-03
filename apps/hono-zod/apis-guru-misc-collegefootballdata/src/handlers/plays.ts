import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const playsHandler = new Hono().get(
  '/plays',
  sValidator(
    'query',
    z.object({
      seasonType: z.string().default('regular').exactOptional(),
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      ),
      week: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      ),
      team: z.string().exactOptional(),
      offense: z.string().exactOptional(),
      defense: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      offenseConference: z.string().exactOptional(),
      defenseConference: z.string().exactOptional(),
      playType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      classification: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
