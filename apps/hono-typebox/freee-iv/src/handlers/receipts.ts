import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ReceiptRequestSchema } from '../components'

export const receiptsHandler = new Hono()
  .get(
    '/receipts',
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?\\d+$' }),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
            (value) => BigInt(value) >= 1n,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
        receipt_number: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        partner_ids: Type.Optional(Type.String({ maxLength: 255 })),
        deal_status: Type.Optional(
          Type.Union([Type.Literal('registered'), Type.Literal('unregistered')]),
        ),
        sending_status: Type.Optional(Type.Union([Type.Literal('sent'), Type.Literal('unsent')])),
        payment_status: Type.Optional(
          Type.Union([Type.Literal('settled'), Type.Literal('unsettled')]),
        ),
        cancel_status: Type.Optional(
          Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')]),
        ),
        start_receipt_date: Type.Optional(
          Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
        ),
        end_receipt_date: Type.Optional(
          Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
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
  .post('/receipts', tbValidator('json', ReceiptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/receipts/templates',
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?\\d+$' }),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
            (value) => BigInt(value) >= 1n,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/receipts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?\\d+$' }),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
            (value) => BigInt(value) >= 1n,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/receipts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
      }),
    ),
    tbValidator('json', ReceiptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/receipts/:id/cancel',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        company_id: Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '事業所ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/receipts/:id/uncancel',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        company_id: Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '事業所ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
