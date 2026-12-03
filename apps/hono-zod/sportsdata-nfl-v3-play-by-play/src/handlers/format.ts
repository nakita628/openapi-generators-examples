import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:season/:week/:hometeam',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        hometeam: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:season/:week/:minutes',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        minutes: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedPlayByPlay/:numberofplays',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
