import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  sValidator('param', type({ bucket: 'string' })),
  sValidator('query', type({ 'key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
