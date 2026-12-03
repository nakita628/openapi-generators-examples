import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const responsivityHandler = new Hono().get(
  '/responsivity',
  sValidator('query', type({ 'period?': "'monthly' | 'weekly'" })),
  (c) => { throw new Error('Not implemented') },
)
