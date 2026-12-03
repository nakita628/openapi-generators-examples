import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:season/:week/:hometeam',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', hometeam: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:season/:week/:minutes',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', minutes: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedPlayByPlay/:numberofplays',
    sValidator('param', type({ format: "'XML' | 'JSON'", numberofplays: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
