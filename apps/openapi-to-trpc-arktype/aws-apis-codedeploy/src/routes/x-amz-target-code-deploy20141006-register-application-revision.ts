import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterApplicationRevisionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006RegisterApplicationRevisionRouter = t.router({
  postXAmzTargetCodeDeploy20141006RegisterApplicationRevision: t.procedure
    .input(RegisterApplicationRevisionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
