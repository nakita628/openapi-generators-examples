import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:gameid',
    sValidator('param', type({ format: "'XML' | 'JSON'", gameid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:date/:minutes',
    sValidator('param', type({ format: "'XML' | 'JSON'", date: 'string', minutes: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
