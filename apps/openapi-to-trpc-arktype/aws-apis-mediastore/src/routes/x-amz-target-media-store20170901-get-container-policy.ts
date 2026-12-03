import { initTRPC, TRPCError } from '@trpc/server'
import { GetContainerPolicyInputSchema, GetContainerPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901GetContainerPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901GetContainerPolicy: t.procedure
    .input(GetContainerPolicyInputSchema)
    .output(GetContainerPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
