import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateMatchmakingConfigurationInputSchema,
  CreateMatchmakingConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateMatchmakingConfigurationRouter = t.router({
  postXAmzTargetGameLiftCreateMatchmakingConfiguration: t.procedure
    .input(CreateMatchmakingConfigurationInputSchema)
    .output(CreateMatchmakingConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
