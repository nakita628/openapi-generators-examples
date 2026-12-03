import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DispositionSchema,
  CollectionModeSchema,
  TransactionIncludeQuerySchema,
  TransactionOriginQuerySchema,
  TransactionStatusQuerySchema,
  TransactionCreateSchema,
  UpdateTransactionSchema,
  TransactionPreviewCreateSchema,
  TransactionReviseSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransactionIncludeQuerySchema),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        billed_at: z.string().exactOptional(),
        collection_mode: CollectionModeSchema.exactOptional(),
        created_at: z.string().exactOptional(),
        customer_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        invoice_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        origin: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransactionOriginQuerySchema),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransactionStatusQuerySchema),
          )
          .exactOptional(),
        subscription_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(30),
          )
          .default(30)
          .exactOptional(),
        updated_at: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransactionIncludeQuerySchema),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', TransactionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id',
    sValidator('param', z.object({ transaction_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransactionIncludeQuerySchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactions/:transaction_id',
    sValidator('param', z.object({ transaction_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransactionIncludeQuerySchema),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/preview', sValidator('json', TransactionPreviewCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/:transaction_id/revise',
    sValidator('param', z.object({ transaction_id: z.string() })),
    sValidator('json', TransactionReviseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id/invoice',
    sValidator('param', z.object({ transaction_id: z.string() })),
    sValidator(
      'query',
      z.object({ disposition: DispositionSchema.default('attachment').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
