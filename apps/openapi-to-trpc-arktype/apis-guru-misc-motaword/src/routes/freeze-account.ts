import { initTRPC, TRPCError } from '@trpc/server'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const freezeAccountRouter = t.router({
  postFreezeAccount: t.procedure.output(OperationStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
