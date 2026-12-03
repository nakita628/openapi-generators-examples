import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateMemberAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceAssociateMemberAccountRouter = t.router({
  postXAmzTargetMacieServiceAssociateMemberAccount: t.procedure
    .input(AssociateMemberAccountRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
