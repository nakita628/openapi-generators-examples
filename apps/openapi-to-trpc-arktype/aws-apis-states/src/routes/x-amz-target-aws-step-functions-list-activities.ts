import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListActivitiesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListActivitiesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListActivities: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListActivitiesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
