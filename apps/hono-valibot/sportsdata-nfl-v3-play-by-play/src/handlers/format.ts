import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:season/:week/:hometeam',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        hometeam: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:season/:week/:minutes',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        minutes: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedPlayByPlay/:numberofplays',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        numberofplays: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
