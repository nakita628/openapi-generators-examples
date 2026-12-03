import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAppRequestSchema, CreateAppResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateAppRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateApp: t.procedure
    .input(CreateAppRequestSchema)
    .output(CreateAppResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
