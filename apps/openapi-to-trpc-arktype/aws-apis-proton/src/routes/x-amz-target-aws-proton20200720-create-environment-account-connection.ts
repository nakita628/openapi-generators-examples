import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateEnvironmentAccountConnectionInputSchema,
  CreateEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720CreateEnvironmentAccountConnection: t.procedure
    .input(CreateEnvironmentAccountConnectionInputSchema)
    .output(CreateEnvironmentAccountConnectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
