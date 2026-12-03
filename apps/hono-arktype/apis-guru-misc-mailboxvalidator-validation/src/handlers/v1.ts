import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono().get(
  '/v1/validation/single',
  sValidator('query', type({ 'format?': "'json' | 'xml'", email: 'string', key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
