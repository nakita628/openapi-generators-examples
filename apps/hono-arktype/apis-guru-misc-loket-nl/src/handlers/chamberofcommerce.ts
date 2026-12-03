import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chamberofcommerceHandler = new Hono().get(
  '/chamberofcommerce/:chamberOfCommerceNumber/companyinformation',
  sValidator('param', type({ chamberOfCommerceNumber: 'string' })),
  sValidator(
    'header',
    type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
