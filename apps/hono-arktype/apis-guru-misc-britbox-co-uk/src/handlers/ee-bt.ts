import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eeBtHandler = new Hono().get(
  '/ee-bt/eligibility',
  sValidator('query', type({ 'lang?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
