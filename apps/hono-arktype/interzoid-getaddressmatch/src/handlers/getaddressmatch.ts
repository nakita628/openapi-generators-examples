import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getaddressmatchHandler = new Hono().get(
  '/getaddressmatch',
  sValidator('query', type({ license: 'string', address: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
