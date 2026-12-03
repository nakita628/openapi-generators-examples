import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const stripeGatewayHandler = new Hono()
  .get(
    '/stripe-gateway/developer/:developerId/accounts',
    tbValidator('param', Type.Object({ developerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/developer/:developerId/accounts',
    tbValidator('param', Type.Object({ developerId: Type.String() })),
    tbValidator('query', Type.Object({ redirectUrl: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/developer/:developerId/accounts/:stripeId',
    tbValidator('param', Type.Object({ developerId: Type.String(), stripeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stripe-gateway/user/:userId/cards',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        isDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards/:cardId',
    tbValidator('param', Type.Object({ userId: Type.String(), cardId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        isDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        address_city: Type.Optional(Type.String()),
        address_country: Type.Optional(Type.String()),
        address_line1: Type.Optional(Type.String()),
        address_line2: Type.Optional(Type.String()),
        address_state: Type.Optional(Type.String()),
        address_zip: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/user/:userId/cards/:cardId',
    tbValidator('param', Type.Object({ userId: Type.String(), cardId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
