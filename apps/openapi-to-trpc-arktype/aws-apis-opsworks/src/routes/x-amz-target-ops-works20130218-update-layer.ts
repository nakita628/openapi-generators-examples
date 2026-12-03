import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateLayerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateLayerRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateLayer: t.procedure
    .input(UpdateLayerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
