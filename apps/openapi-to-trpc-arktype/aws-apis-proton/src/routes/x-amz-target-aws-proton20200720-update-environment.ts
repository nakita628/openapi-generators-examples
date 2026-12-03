import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEnvironmentInputSchema, UpdateEnvironmentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateEnvironmentRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateEnvironment: t.procedure
    .input(UpdateEnvironmentInputSchema)
    .output(UpdateEnvironmentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
