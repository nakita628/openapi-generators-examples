import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const helpHandler = new Hono().get(
  '/help/countries',
  sValidator('query', type({ 'format?': "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
