import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserProfileRequestSchema, DeleteUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DeleteUserProfileRouter = t.router({
  postXAmzTargetCodeStar20170419DeleteUserProfile: t.procedure
    .input(DeleteUserProfileRequestSchema)
    .output(DeleteUserProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
