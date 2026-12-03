import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PaymentTokenRequestSchema, SetupTokenRequestSchema } from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/vault/payment-tokens',
    tbValidator(
      'query',
      Type.Object({
        customer_id: Type.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 }),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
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
  .post(
    '/v3/vault/payment-tokens',
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({ pattern: '^.*$', minLength: 1, maxLength: 10000 }),
        ),
      }),
    ),
    tbValidator('json', PaymentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/payment-tokens/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/vault/payment-tokens/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/vault/setup-tokens',
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({ pattern: '^.*$', minLength: 1, maxLength: 10000 }),
        ),
      }),
    ),
    tbValidator('json', SetupTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/setup-tokens/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
