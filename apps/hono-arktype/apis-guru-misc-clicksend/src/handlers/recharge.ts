import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rechargeHandler = new Hono()
  .get('/recharge/credit-card', (c) => { throw new Error('Not implemented') })
  .put(
    '/recharge/credit-card',
    sValidator(
      'json',
      type({
        bank_name: type('string').describe("Your bank's name that issued the credit card."),
        cvc: type('number').describe('Your CVC digits.'),
        expiry_month: type('number').describe('Your credit card expiry month.'),
        'expiry_year?': type('number').describe('Your credit card expiry year.'),
        name: type('string').describe('Your name.'),
        'number?': type('number').describe('Your credit card no.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recharge/packages?country=:country',
    sValidator('param', type({ country: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recharge/purchase/:package_id',
    sValidator(
      'param',
      type({
        package_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/recharge/transactions', (c) => { throw new Error('Not implemented') })
  .get(
    '/recharge/transactions/:transaction_id',
    sValidator('param', type({ transaction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
