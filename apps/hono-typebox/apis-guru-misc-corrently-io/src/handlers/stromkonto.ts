import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const stromkontoHandler = new Hono()
  .get(
    '/stromkonto/balances',
    tbValidator('query', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stromkonto/choices',
    tbValidator('query', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/login',
    tbValidator('json', Type.Object({ email: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/prepareTransaction',
    tbValidator(
      'json',
      Type.Object({
        account: Type.Optional(
          Type.String({ description: 'Stromkonto account address of sender' }),
        ),
        signature: Type.Optional(
          Type.String({
            description:
              'Signature per Stromkonto setting (might be simple email confirmation link)',
          }),
        ),
        to: Type.Optional(Type.String({ description: 'Stromkonto account address of reciever' })),
        value: Type.Optional(
          Type.Integer({
            description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
          }),
        ),
        variation: Type.Optional(
          Type.Union([
            Type.Literal('gsb'),
            Type.Literal('erzeugung'),
            Type.Literal('eigenstrom'),
            Type.Literal('co2'),
            Type.Literal('baeume'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/register',
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(Type.String()),
        first_name: Type.Optional(Type.String()),
        last_name: Type.Optional(Type.String()),
        zipcode: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
