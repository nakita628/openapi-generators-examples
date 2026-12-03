import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  sValidator('json', type({ 'event?': 'string | string' })),
  (c) => { throw new Error('Not implemented') },
)
