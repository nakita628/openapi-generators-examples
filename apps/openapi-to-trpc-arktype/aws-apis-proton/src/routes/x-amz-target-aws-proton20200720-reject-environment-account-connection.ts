import { initTRPC, TRPCError } from '@trpc/server'
import {
  RejectEnvironmentAccountConnectionInputSchema,
  RejectEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnection: t.procedure
    .input(RejectEnvironmentAccountConnectionInputSchema)
    .output(RejectEnvironmentAccountConnectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
