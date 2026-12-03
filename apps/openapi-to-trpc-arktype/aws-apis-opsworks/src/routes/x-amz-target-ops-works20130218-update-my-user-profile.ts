import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateMyUserProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateMyUserProfileRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateMyUserProfile: t.procedure
    .input(UpdateMyUserProfileRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
