import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateRuntimeConfigurationInputSchema,
  UpdateRuntimeConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateRuntimeConfigurationRouter = t.router({
  postXAmzTargetGameLiftUpdateRuntimeConfiguration: t.procedure
    .input(UpdateRuntimeConfigurationInputSchema)
    .output(UpdateRuntimeConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
