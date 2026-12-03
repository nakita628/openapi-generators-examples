import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getcountrymatchHandler = new Hono().get(
  '/getcountrymatch',
  sValidator('query', type({ license: 'string', country: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
