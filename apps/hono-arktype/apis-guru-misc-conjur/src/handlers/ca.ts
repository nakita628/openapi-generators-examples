import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const caHandler = new Hono().post(
  '/ca/:account/:service_id/sign',
  sValidator(
    'param',
    type({
      account: AccountNameSchema,
      service_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  ),
  sValidator(
    'header',
    type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  ),
  sValidator('form', type({ csr: 'string', ttl: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
