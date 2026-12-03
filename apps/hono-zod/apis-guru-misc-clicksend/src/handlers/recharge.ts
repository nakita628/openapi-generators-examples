import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rechargeHandler = new Hono()
  .get('/recharge/credit-card', (c) => { throw new Error('Not implemented') })
  .put(
    '/recharge/credit-card',
    sValidator(
      'json',
      z
        .object({
          bank_name: z
            .string()
            .meta({ description: "Your bank's name that issued the credit card." }),
          cvc: z.number().meta({ description: 'Your CVC digits.' }),
          expiry_month: z.number().meta({ description: 'Your credit card expiry month.' }),
          expiry_year: z
            .number()
            .meta({ description: 'Your credit card expiry year.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Your name.' }),
          number: z.number().meta({ description: 'Your credit card no.' }).exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recharge/packages?country=:country',
    sValidator('param', z.object({ country: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recharge/purchase/:package_id',
    sValidator(
      'param',
      z.object({
        package_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/recharge/transactions', (c) => { throw new Error('Not implemented') })
  .get(
    '/recharge/transactions/:transaction_id',
    sValidator('param', z.object({ transaction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
