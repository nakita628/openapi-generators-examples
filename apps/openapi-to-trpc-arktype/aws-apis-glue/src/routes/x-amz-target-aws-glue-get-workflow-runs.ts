import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetWorkflowRunsResponseSchema,
  NameStringSchema,
  NullableBooleanSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRunsRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflowRuns: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Name: type(NameStringSchema).and(
          type('unknown').describe(
            'Name of the workflow whose metadata of runs should be returned.',
          ),
        ),
        'IncludeGraph?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Specifies whether to include the workflow graph in response or not.',
          ),
        ),
      }),
    )
    .output(GetWorkflowRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
