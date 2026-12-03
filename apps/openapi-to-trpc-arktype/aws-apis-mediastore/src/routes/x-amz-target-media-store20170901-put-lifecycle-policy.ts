import { initTRPC, TRPCError } from '@trpc/server'
import { PutLifecyclePolicyInputSchema, PutLifecyclePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901PutLifecyclePolicyRouter = t.router({
  postXAmzTargetMediaStore20170901PutLifecyclePolicy: t.procedure
    .input(PutLifecyclePolicyInputSchema)
    .output(PutLifecyclePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
