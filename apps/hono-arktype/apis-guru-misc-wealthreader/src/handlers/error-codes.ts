import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  sValidator('query', type({ 'lang?': "'es' | 'en'" })),
  (c) => { throw new Error('Not implemented') },
)
