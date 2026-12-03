import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteCustomEntityTypeRequestSchema,
  DeleteCustomEntityTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteCustomEntityTypeRouter = t.router({
  postXAmzTargetAWSGlueDeleteCustomEntityType: t.procedure
    .input(DeleteCustomEntityTypeRequestSchema)
    .output(DeleteCustomEntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
