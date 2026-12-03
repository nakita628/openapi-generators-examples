import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteContainerPolicyInputSchema, DeleteContainerPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteContainerPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteContainerPolicy: t.procedure
    .input(DeleteContainerPolicyInputSchema)
    .output(DeleteContainerPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
