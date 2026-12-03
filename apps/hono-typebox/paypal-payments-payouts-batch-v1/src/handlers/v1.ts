import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreatePayoutRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/payments/payouts',
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 }),
        ),
      }),
    ),
    tbValidator('json', CreatePayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/payouts/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        total_required: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/payouts-item/:payout_item_id',
    tbValidator(
      'param',
      Type.Object({
        payout_item_id: Type.String({ pattern: '^.*$', minLength: 1, maxLength: 32 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/payouts-item/:payout_item_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        payout_item_id: Type.String({ pattern: '^.*$', minLength: 1, maxLength: 32 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
