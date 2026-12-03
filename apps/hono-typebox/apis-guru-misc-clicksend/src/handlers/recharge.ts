import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const rechargeHandler = new Hono()
  .get('/recharge/credit-card', (c) => { throw new Error('Not implemented') })
  .put(
    '/recharge/credit-card',
    tbValidator(
      'json',
      Type.Object(
        {
          bank_name: Type.String({ description: "Your bank's name that issued the credit card." }),
          cvc: Type.Number({ description: 'Your CVC digits.' }),
          expiry_month: Type.Number({ description: 'Your credit card expiry month.' }),
          expiry_year: Type.Optional(Type.Number({ description: 'Your credit card expiry year.' })),
          name: Type.String({ description: 'Your name.' }),
          number: Type.Optional(Type.Number({ description: 'Your credit card no.' })),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recharge/packages?country=:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recharge/purchase/:package_id',
    tbValidator(
      'param',
      Type.Object({
        package_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/recharge/transactions', (c) => { throw new Error('Not implemented') })
  .get(
    '/recharge/transactions/:transaction_id',
    tbValidator('param', Type.Object({ transaction_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
