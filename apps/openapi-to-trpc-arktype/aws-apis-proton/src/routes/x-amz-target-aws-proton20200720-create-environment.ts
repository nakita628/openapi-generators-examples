import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEnvironmentInputSchema, CreateEnvironmentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateEnvironmentRouter = t.router({
  postXAmzTargetAwsProton20200720CreateEnvironment: t.procedure
    .input(CreateEnvironmentInputSchema)
    .output(CreateEnvironmentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
