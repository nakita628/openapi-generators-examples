import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postHandler = new Hono().post(
  '/post',
  sValidator('cookie', type({ 'foo?': 'string', 'bar?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
