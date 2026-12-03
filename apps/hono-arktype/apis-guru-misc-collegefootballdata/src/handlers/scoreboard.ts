import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  sValidator('query', type({ 'classification?': 'string', 'conference?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
