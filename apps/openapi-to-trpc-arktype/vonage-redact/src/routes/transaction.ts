import { initTRPC, TRPCError } from '@trpc/server'
import { RedactTransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  postTransaction: t.procedure.input(RedactTransactionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
