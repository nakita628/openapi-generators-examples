import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rootHandler = new Hono().post(
  '/',
  sValidator(
    'json',
    type({ 'id?': 'string', 'propWithReadOnly?': 'string', 'propWithWriteOnly?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
