import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const binHandler = new Hono().get(
  '/:bin',
  sValidator('param', type({ bin: 'string' })),
  sValidator('query', type({ api_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
