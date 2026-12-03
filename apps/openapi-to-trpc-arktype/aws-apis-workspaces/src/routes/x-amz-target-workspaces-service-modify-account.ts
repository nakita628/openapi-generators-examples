import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyAccountRequestSchema, ModifyAccountResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyAccountRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyAccount: t.procedure
    .input(ModifyAccountRequestSchema)
    .output(ModifyAccountResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
