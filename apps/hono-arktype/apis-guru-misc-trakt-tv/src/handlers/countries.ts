import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const countriesHandler = new Hono().get(
  '/countries/:type',
  sValidator('param', type({ type: "'movies' | 'shows'" })),
  sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
