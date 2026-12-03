import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const urlDecodeHandler = new Hono().post(
  '/URLDecode',
  sValidator(
    'json',
    type({ source: type('string').describe('Encoded string variable or text value') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
