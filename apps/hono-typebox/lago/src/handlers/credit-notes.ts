import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreditNoteCreateInputSchema,
  CreditNoteUpdateInputSchema,
  CreditNoteEstimateInputSchema,
  CreditNoteMetadataRequestSchema,
} from '../components'

export const creditNotesHandler = new Hono()
  .get(
    '/credit_notes',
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
        issuing_date_from: Type.Optional(Type.String({ format: 'date', examples: ['2022-07-08'] })),
        issuing_date_to: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
        search_term: Type.Optional(Type.String({ examples: ['Jane'] })),
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        reason: Type.Optional(
          Type.Union([
            Type.Literal('product_unsatisfactory'),
            Type.Literal('order_change'),
            Type.Literal('order_cancellation'),
            Type.Literal('fraudulent_charge'),
            Type.Literal('duplicated_charge'),
            Type.Literal('other'),
          ]),
        ),
        credit_status: Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('consumed'), Type.Literal('voided')]),
        ),
        refund_status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')]),
        ),
        invoice_number: Type.Optional(Type.String({ examples: ['INV-001-002'] })),
        purchase_order_number: Type.Optional(Type.String({ examples: ['PO-123'] })),
        amount_from: Type.Optional(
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
        amount_to: Type.Optional(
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
        'types[]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('credit'), Type.Literal('refund'), Type.Literal('offset')]),
            { examples: [['credit', 'refund']] },
          ),
        ),
        self_billed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
  .post('/credit_notes', tbValidator('json', CreditNoteCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/credit_notes/:lago_id',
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
    '/credit_notes/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', CreditNoteUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes/:lago_id/download',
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
  .post(
    '/credit_notes/:lago_id/download_xml',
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
  .post('/credit_notes/estimate', tbValidator('json', CreditNoteEstimateInputSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/credit_notes/:lago_id/void',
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
  .post(
    '/credit_notes/:lago_id/metadata',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'],
        }),
      }),
    ),
    tbValidator('json', CreditNoteMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credit_notes/:lago_id/metadata',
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
  .patch(
    '/credit_notes/:lago_id/metadata',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', CreditNoteMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credit_notes/:lago_id/metadata/:key',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        key: Type.String({ examples: ['external_id'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
