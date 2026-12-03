import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreditNoteCreateInputSchema,
  CreditNoteUpdateInputSchema,
  CreditNoteEstimateInputSchema,
  CreditNoteMetadataRequestSchema,
} from '../components'

export const creditNotesHandler = new Hono()
  .get(
    '/credit_notes',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        issuing_date_from: z.iso
          .date()
          .meta({ examples: ['2022-07-08'] })
          .exactOptional(),
        issuing_date_to: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        reason: z
          .enum([
            'product_unsatisfactory',
            'order_change',
            'order_cancellation',
            'fraudulent_charge',
            'duplicated_charge',
            'other',
          ])
          .exactOptional(),
        credit_status: z.enum(['available', 'consumed', 'voided']).exactOptional(),
        refund_status: z.enum(['pending', 'succeeded', 'failed']).exactOptional(),
        invoice_number: z
          .string()
          .meta({ examples: ['INV-001-002'] })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .meta({ examples: ['PO-123'] })
          .exactOptional(),
        amount_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [9000] })
          .exactOptional(),
        amount_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100000] })
          .exactOptional(),
        'types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['credit', 'refund', 'offset'])),
          )
          .meta({ examples: [['credit', 'refund']] })
          .exactOptional(),
        self_billed: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit_notes', sValidator('json', CreditNoteCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/credit_notes/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/credit_notes/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator('json', CreditNoteUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes/:lago_id/download',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes/:lago_id/download_xml',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit_notes/estimate', sValidator('json', CreditNoteEstimateInputSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/credit_notes/:lago_id/void',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes/:lago_id/metadata',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'] }) }),
    ),
    sValidator('json', CreditNoteMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credit_notes/:lago_id/metadata',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/credit_notes/:lago_id/metadata',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator('json', CreditNoteMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credit_notes/:lago_id/metadata/:key',
    sValidator(
      'param',
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
