import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListMapRunsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListMapRunsRouter = t.router({
  postXAmzTargetAWSStepFunctionsListMapRuns: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        executionArn: type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
          ),
        ),
      }),
    )
    .output(ListMapRunsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
