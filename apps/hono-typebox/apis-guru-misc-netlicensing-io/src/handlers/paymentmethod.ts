import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const paymentmethodHandler = new Hono()
  .get('/paymentmethod', (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentmethod/:paymentMethodNumber',
    tbValidator('param', Type.Object({ paymentMethodNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentmethod/:paymentMethodNumber',
    tbValidator('param', Type.Object({ paymentMethodNumber: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'paypal.subject': Type.Optional(
          Type.String({
            description:
              'The e-mail address of the PayPal account for which you are making the API calls.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
