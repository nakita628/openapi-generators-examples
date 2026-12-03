import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const matchHandler = new Hono()
  .get(
    '/match/:match_key',
    sValidator('param', type({ match_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/simple',
    sValidator('param', type({ match_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/timeseries',
    sValidator('param', type({ match_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/zebra_motionworks',
    sValidator('param', type({ match_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
