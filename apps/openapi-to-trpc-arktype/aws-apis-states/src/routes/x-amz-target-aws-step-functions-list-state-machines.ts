import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStateMachinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListStateMachinesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListStateMachines: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListStateMachinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
