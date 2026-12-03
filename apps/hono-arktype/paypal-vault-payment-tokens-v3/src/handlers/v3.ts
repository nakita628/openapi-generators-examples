import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaymentTokenRequestSchema, SetupTokenRequestSchema } from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/vault/payment-tokens',
    sValidator(
      'query',
      type({
        customer_id: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10'),
        'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/vault/payment-tokens',
    sValidator(
      'header',
      type({
        'paypal-request-id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
      }),
    ),
    sValidator('json', PaymentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/payment-tokens/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/vault/payment-tokens/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/vault/setup-tokens',
    sValidator(
      'header',
      type({
        'paypal-request-id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
      }),
    ),
    sValidator('json', SetupTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/setup-tokens/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
