import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    type({ 'package?': 'string', ip: 'string', 'format?': "'json' | 'xml'", key: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
