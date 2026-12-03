import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const swatchHandler = new Hono().get(
  '/swatch/',
  sValidator('query', type({ color: 'string', 'name?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
