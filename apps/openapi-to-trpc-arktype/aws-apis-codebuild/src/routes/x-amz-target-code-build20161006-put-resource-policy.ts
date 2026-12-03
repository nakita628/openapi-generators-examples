import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourcePolicyInputSchema, PutResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006PutResourcePolicyRouter = t.router({
  postXAmzTargetCodeBuild20161006PutResourcePolicy: t.procedure
    .input(PutResourcePolicyInputSchema)
    .output(PutResourcePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
