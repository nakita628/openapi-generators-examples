import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oneOfWithTypeHandler = new Hono().post(
  '/one-of-with-type',
  sValidator(
    'json',
    type({
      'event?': type(type('unknown').describe('oneof one')).or(
        type('unknown').describe('oneof two'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
