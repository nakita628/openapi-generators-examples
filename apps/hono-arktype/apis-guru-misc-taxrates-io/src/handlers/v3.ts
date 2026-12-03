import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v3Handler = new Hono().get(
  '/v3/tax/rates',
  sValidator(
    'query',
    type({
      'domain?': 'string',
      'filter?': 'string',
      'cursor?': 'string',
      'Product_code?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
