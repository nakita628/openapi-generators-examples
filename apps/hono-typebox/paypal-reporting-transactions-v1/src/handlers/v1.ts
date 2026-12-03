import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/reporting/transactions',
    tbValidator(
      'query',
      Type.Object({
        transaction_id: Type.Optional(Type.String({ minLength: 17, maxLength: 19 })),
        transaction_type: Type.Optional(Type.String()),
        transaction_status: Type.Optional(Type.String()),
        transaction_amount: Type.Optional(Type.String()),
        transaction_currency: Type.Optional(Type.String()),
        start_date: Type.String({
          pattern:
            '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
          minLength: 20,
          maxLength: 64,
        }),
        end_date: Type.String({
          pattern:
            '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
          minLength: 20,
          maxLength: 64,
        }),
        payment_instrument_type: Type.Optional(Type.String()),
        store_id: Type.Optional(Type.String()),
        terminal_id: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String({ default: 'transaction_info' })),
        balance_affecting_records_only: Type.Optional(Type.String({ default: 'Y' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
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
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/balances',
    tbValidator(
      'query',
      Type.Object({
        as_of_time: Type.Optional(
          Type.String({
            pattern:
              '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
            minLength: 20,
            maxLength: 64,
          }),
        ),
        currency_code: Type.Optional(Type.String({ minLength: 3, maxLength: 3 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
