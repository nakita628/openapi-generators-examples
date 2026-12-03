import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  sValidator(
    'param',
    type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
    }),
  ),
  sValidator(
    'query',
    type({
      'api_key?': 'string',
      sale_date: type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
