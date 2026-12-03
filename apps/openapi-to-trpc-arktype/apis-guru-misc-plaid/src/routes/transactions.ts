import { initTRPC, TRPCError } from '@trpc/server'
import {
  TransactionsEnrichGetRequestSchema,
  TransactionsEnrichGetResponseSchema,
  TransactionsGetRequestSchema,
  TransactionsGetResponseSchema,
  TransactionsRecurringGetRequestSchema,
  TransactionsRecurringGetResponseSchema,
  TransactionsRefreshRequestSchema,
  TransactionsRefreshResponseSchema,
  TransactionsSyncRequestSchema,
  TransactionsSyncResponseSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  postTransactionsEnrich: t.procedure
    .input(TransactionsEnrichGetRequestSchema)
    .output(TransactionsEnrichGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsGet: t.procedure
    .input(TransactionsGetRequestSchema)
    .output(TransactionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsRecurringGet: t.procedure
    .input(TransactionsRecurringGetRequestSchema)
    .output(TransactionsRecurringGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsRefresh: t.procedure
    .input(TransactionsRefreshRequestSchema)
    .output(TransactionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsSync: t.procedure
    .input(TransactionsSyncRequestSchema)
    .output(TransactionsSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
