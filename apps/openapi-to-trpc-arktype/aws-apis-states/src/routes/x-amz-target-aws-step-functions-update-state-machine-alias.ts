import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateStateMachineAliasInputSchema,
  UpdateStateMachineAliasOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsUpdateStateMachineAliasRouter = t.router({
  postXAmzTargetAWSStepFunctionsUpdateStateMachineAlias: t.procedure
    .input(UpdateStateMachineAliasInputSchema)
    .output(UpdateStateMachineAliasOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
