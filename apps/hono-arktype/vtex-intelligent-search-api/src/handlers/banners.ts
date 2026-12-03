import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  sValidator('param', type({ facets: 'string | null' })),
  sValidator('query', type({ 'query?': 'string', 'locale?': 'string | null' })),
  (c) => { throw new Error('Not implemented') },
)
