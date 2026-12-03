import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const returnsHandler = new Hono()
  .get(
    '/returns',
    tbValidator(
      'query',
      Type.Object({
        fromDate: Type.String(),
        toDate: Type.String(),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '80' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/returns',
    tbValidator(
      'json',
      Type.Object({
        items: Type.Array(
          Type.Object({
            quantityExpected: Type.Integer({ minimum: 1, examples: [1] }),
            sku: Type.String(),
          }),
        ),
        merchantOrderId: Type.Optional(Type.String()),
        recipient: Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
        rmaNumber: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
