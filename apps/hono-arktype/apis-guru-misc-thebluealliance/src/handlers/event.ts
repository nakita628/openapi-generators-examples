import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventHandler = new Hono()
  .get(
    '/event/:event_key',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/alliances',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/awards',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/district_points',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/insights',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/matches',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/matches/keys',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/matches/simple',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/matches/timeseries',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/oprs',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/predictions',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/rankings',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/simple',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/teams',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/teams/keys',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/teams/simple',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/teams/statuses',
    sValidator('param', type({ event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
