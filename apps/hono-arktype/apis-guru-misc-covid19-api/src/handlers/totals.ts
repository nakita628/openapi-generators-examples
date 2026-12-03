import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const totalsHandler = new Hono().get(
  '/totals',
  sValidator('query', type({ 'format?': "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
