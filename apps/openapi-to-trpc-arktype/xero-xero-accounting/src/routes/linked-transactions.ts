import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinkedTransactionSchema, LinkedTransactionsSchema } from '../components'

const t = initTRPC.create()

export const LinkedTransactionsRouter = t.router({
  getLinkedTransactions: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'LinkedTransactionID?': 'string.uuid',
        'SourceTransactionID?': 'string.uuid',
        'ContactID?': 'string.uuid',
        'Status?': 'string',
        'TargetTransactionID?': 'string.uuid',
      }),
    )
    .output(LinkedTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinkedTransactions: t.procedure
    .input(LinkedTransactionSchema)
    .output(LinkedTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinkedTransactionsLinkedTransactionID: t.procedure
    .input(type({ LinkedTransactionID: 'string.uuid' }))
    .output(LinkedTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkedTransactionsLinkedTransactionID: t.procedure
    .input(
      type({
        LinkedTransactionID: 'string.uuid',
        'LinkedTransactions?': type(LinkedTransactionSchema).array(),
      }),
    )
    .output(LinkedTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinkedTransactionsLinkedTransactionID: t.procedure
    .input(type({ LinkedTransactionID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
