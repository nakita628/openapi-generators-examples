import { initTRPC, TRPCError } from '@trpc/server'
import {
  ValidateMatchmakingRuleSetInputSchema,
  ValidateMatchmakingRuleSetOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftValidateMatchmakingRuleSetRouter = t.router({
  postXAmzTargetGameLiftValidateMatchmakingRuleSet: t.procedure
    .input(ValidateMatchmakingRuleSetInputSchema)
    .output(ValidateMatchmakingRuleSetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
