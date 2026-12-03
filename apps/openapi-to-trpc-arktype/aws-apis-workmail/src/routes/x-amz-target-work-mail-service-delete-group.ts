import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGroupRequestSchema, DeleteGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteGroupRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteGroup: t.procedure
    .input(DeleteGroupRequestSchema)
    .output(DeleteGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
