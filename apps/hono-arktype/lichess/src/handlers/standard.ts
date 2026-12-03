import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const standardHandler = new Hono().get(
  '/standard',
  sValidator('query', type({ fen: 'string', 'dtc?': "'never' | 'auxiliary' | 'always'" })),
  (c) => { throw new Error('Not implemented') },
)
