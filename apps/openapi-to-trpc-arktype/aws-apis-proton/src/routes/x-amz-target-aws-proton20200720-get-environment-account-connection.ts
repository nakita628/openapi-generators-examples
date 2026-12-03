import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetEnvironmentAccountConnectionInputSchema,
  GetEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720GetEnvironmentAccountConnection: t.procedure
    .input(GetEnvironmentAccountConnectionInputSchema)
    .output(GetEnvironmentAccountConnectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
