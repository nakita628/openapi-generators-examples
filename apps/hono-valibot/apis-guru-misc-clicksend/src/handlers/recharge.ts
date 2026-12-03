import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rechargeHandler = new Hono()
  .get('/recharge/credit-card', (c) => { throw new Error('Not implemented') })
  .put(
    '/recharge/credit-card',
    sValidator(
      'json',
      v.pipe(
        v.object({
          bank_name: v.pipe(
            v.string(),
            v.description("Your bank's name that issued the credit card."),
          ),
          cvc: v.pipe(v.number(), v.description('Your CVC digits.')),
          expiry_month: v.pipe(v.number(), v.description('Your credit card expiry month.')),
          expiry_year: v.optional(
            v.pipe(v.number(), v.description('Your credit card expiry year.')),
          ),
          name: v.pipe(v.string(), v.description('Your name.')),
          number: v.optional(v.pipe(v.number(), v.description('Your credit card no.'))),
        }),
        v.metadata({
          examples: [
            {
              bank_name: 'Robotic Banking',
              cvc: '123',
              expiry_month: '05',
              expiry_year: '2016',
              name: 'Roland Robot',
              number: '5520000000000000',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recharge/packages?country=:country',
    sValidator('param', v.object({ country: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recharge/purchase/:package_id',
    sValidator(
      'param',
      v.object({
        package_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/recharge/transactions', (c) => { throw new Error('Not implemented') })
  .get(
    '/recharge/transactions/:transaction_id',
    sValidator('param', v.object({ transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
