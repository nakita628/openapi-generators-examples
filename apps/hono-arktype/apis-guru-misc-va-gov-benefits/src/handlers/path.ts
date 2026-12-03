import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pathHandler = new Hono().put(
  '/path',
  sValidator('header', type({ 'content-md5?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
