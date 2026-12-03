import { initTRPC, TRPCError } from '@trpc/server'
import { GenericResponseSchema, PerformVerificationRequestSchema } from '../components'

const t = initTRPC.create()

export const checkAccountHolderRouter = t.router({
  postCheckAccountHolder: t.procedure
    .input(PerformVerificationRequestSchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
