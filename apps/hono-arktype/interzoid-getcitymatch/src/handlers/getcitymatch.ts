import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getcitymatchHandler = new Hono().get(
  '/getcitymatch',
  sValidator('query', type({ license: 'string', city: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
