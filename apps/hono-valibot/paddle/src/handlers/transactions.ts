import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TransactionIncludeQuerySchema),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        billed_at: v.optional(v.string()),
        collection_mode: v.optional(CollectionModeSchema),
        created_at: v.optional(v.string()),
        customer_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        invoice_number: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        origin: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TransactionOriginQuerySchema),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TransactionStatusQuerySchema),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(30),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        updated_at: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TransactionIncludeQuerySchema),
          ),
        }),
      ),
    ),
    sValidator('json', TransactionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id',
    sValidator('param', v.object({ transaction_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TransactionIncludeQuerySchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactions/:transaction_id',
    sValidator('param', v.object({ transaction_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TransactionIncludeQuerySchema),
          ),
        }),
      ),
    ),
    sValidator('json', UpdateTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/preview', sValidator('json', TransactionPreviewCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/:transaction_id/revise',
    sValidator('param', v.object({ transaction_id: v.string() })),
    sValidator('json', TransactionReviseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id/invoice',
    sValidator('param', v.object({ transaction_id: v.string() })),
    sValidator('query', v.object({ disposition: v.optional(DispositionSchema, 'attachment') })),
    (c) => { throw new Error('Not implemented') },
  )
