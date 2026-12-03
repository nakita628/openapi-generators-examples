import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  sValidator(
    'query',
    z.object({
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000000),
        )
        .default(102400)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
