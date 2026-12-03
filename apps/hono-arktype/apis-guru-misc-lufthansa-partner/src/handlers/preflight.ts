import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  sValidator('param', type({ ticketnumber: 'string' })),
  sValidator('query', type({ emailAddress: 'string' })),
  sValidator('header', type({ accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
