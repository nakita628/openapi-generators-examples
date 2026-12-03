import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PaymentRequestCreateInputSchema } from '../components'

export const paymentRequestsHandler = new Hono()
  .get(
    '/payment_requests',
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
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        external_customer_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        payment_status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('failed'), Type.Literal('succeeded')], {
            examples: ['pending'],
          }),
        ),
        'billing_entity_codes[]': Type.Optional(
          Type.Array(Type.String(), {
            examples: [['billing_entity_code_1', 'billing_entity_code_2']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payment_requests', tbValidator('json', PaymentRequestCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payment_requests/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
