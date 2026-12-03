import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:gameid',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), gameid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:date/:minutes',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        date: z.string(),
        minutes: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
