import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const suggestHandler = new Hono().get(
  '/suggest',
  sValidator('query', type({ q: 'string', source: "'NSIDC' | 'ADE'" })),
  (c) => { throw new Error('Not implemented') },
)
