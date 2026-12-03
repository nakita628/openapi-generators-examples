import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  getTransactionId: t.procedure
    .input(type({ id: 'string', 'id_type?': "'request_id'" }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
