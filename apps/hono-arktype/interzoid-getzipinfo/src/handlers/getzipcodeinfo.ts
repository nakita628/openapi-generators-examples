import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getzipcodeinfoHandler = new Hono().get(
  '/getzipcodeinfo',
  sValidator('query', type({ license: 'string', zip: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
