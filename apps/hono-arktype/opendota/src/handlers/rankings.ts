import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rankingsHandler = new Hono().get(
  '/rankings',
  sValidator('query', type({ hero_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
