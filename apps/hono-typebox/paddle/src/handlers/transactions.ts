import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(TransactionIncludeQuerySchema)),
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        billed_at: Type.Optional(Type.String()),
        collection_mode: Type.Optional(CollectionModeSchema),
        created_at: Type.Optional(Type.String()),
        customer_id: Type.Optional(Type.Array(Type.String())),
        invoice_number: Type.Optional(Type.Array(Type.String())),
        origin: Type.Optional(Type.Array(TransactionOriginQuerySchema)),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(TransactionStatusQuerySchema)),
        subscription_id: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 30,
              () => 'must be <= 30',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_at: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(TransactionIncludeQuerySchema)) }),
    ),
    tbValidator('json', TransactionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id',
    tbValidator('param', Type.Object({ transaction_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(TransactionIncludeQuerySchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactions/:transaction_id',
    tbValidator('param', Type.Object({ transaction_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(TransactionIncludeQuerySchema)) }),
    ),
    tbValidator('json', UpdateTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/preview', tbValidator('json', TransactionPreviewCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/:transaction_id/revise',
    tbValidator('param', Type.Object({ transaction_id: Type.String() })),
    tbValidator('json', TransactionReviseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id/invoice',
    tbValidator('param', Type.Object({ transaction_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        disposition: Type.Optional(Type.Intersect([DispositionSchema], { default: 'attachment' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
