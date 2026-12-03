import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdjustmentActionQuerySchema,
  AdjustmentCreateSchema,
  AdjustmentCreditNotePdfSchema,
  AdjustmentSchema,
  AdjustmentStatusQuerySchema,
  DispositionSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const adjustmentsRouter = t.router({
  getAdjustments: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'action?': type(AdjustmentActionQuerySchema).array(),
        'customer_id?': 'string[]',
        'order_by?': 'string',
        'per_page?': 'number.integer <= 50',
        'status?': type(AdjustmentStatusQuerySchema).array(),
        'subscription_id?': 'string[]',
        'transaction_id?': 'string[]',
      }),
    )
    .output(type({ data: type(AdjustmentSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdjustments: t.procedure
    .input(AdjustmentCreateSchema)
    .output(type({ data: AdjustmentSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdjustmentsAdjustmentIdCreditNote: t.procedure
    .input(type({ adjustment_id: 'string', 'disposition?': DispositionSchema }))
    .output(type({ data: AdjustmentCreditNotePdfSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
