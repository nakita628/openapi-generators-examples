import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getcitystandardHandler = new Hono().get(
  '/getcitystandard',
  sValidator('query', type({ license: 'string', city: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
