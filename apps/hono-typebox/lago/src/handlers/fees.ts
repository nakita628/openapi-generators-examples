import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CurrencySchema, FeeUpdateInputSchema } from '../components'

export const feesHandler = new Hono()
  .get(
    '/fees',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        external_customer_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        external_subscription_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        event_transaction_id: Type.Optional(Type.String({ examples: ['et_12345678'] })),
        currency: Type.Optional(Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })])),
        fee_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('charge'),
              Type.Literal('fixed_charge'),
              Type.Literal('add_on'),
              Type.Literal('subscription'),
              Type.Literal('credit'),
              Type.Literal('commitment'),
            ],
            { examples: ['charge'] },
          ),
        ),
        billable_metric_code: Type.Optional(Type.String({ examples: ['bm_code'] })),
        payment_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('succeeded'),
              Type.Literal('failed'),
              Type.Literal('refunded'),
            ],
            { examples: ['succeeded'] },
          ),
        ),
        created_at_from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
        ),
        created_at_to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
        ),
        succeeded_at_from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
        ),
        succeeded_at_to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
        ),
        failed_at_from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
        ),
        failed_at_to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
        ),
        refunded_at_from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
        ),
        refunded_at_to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fees/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fees/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', FeeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fees/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
