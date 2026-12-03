import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SubscriptionUpdateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        productGroupKeys: Type.Optional(Type.Array(Type.String())),
        includes: Type.Optional(Type.Union([Type.Literal('addons'), Type.Literal('relations')])),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2000,
              () => 'must be <= 2000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('expiresAt'), Type.Literal('-expiresAt')], {
            default: '-expiresAt',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-shopper-id': Type.Optional(Type.String()),
        'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/productGroups',
    tbValidator(
      'header',
      Type.Object({
        'x-shopper-id': Type.Optional(Type.String()),
        'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-shopper-id': Type.Optional(Type.String()),
        'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('json', SubscriptionUpdateSchema),
    tbValidator(
      'form',
      Type.Object({
        paymentProfileId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        renewAuto: Type.Optional(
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
