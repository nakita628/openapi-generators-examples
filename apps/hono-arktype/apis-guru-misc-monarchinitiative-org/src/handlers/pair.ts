import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  sValidator('param', type({ id2: 'string', id1: 'string' })),
  sValidator('query', type({ 'object_category?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
