import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const creditHandler = new Hono().get(
  '/credit',
  sValidator('query', type({ keyid: 'string', credit: "'1' | '2'" })),
  (c) => { throw new Error('Not implemented') },
)
