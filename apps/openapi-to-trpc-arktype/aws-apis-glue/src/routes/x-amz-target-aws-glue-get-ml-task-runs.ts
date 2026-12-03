import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetMLTaskRunsResponseSchema,
  HashStringSchema,
  TaskRunFilterCriteriaSchema,
  TaskRunSortCriteriaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTaskRunsRouter = t.router({
  postXAmzTargetAWSGlueGetMLTaskRuns: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        TransformId: type(HashStringSchema).and(
          type('unknown').describe('The unique identifier of the machine learning transform.'),
        ),
        'Filter?': type(TaskRunFilterCriteriaSchema).and(
          type('unknown').describe(
            'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
          ),
        ),
        'Sort?': type(TaskRunSortCriteriaSchema).and(
          type('unknown').describe(
            'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
          ),
        ),
      }),
    )
    .output(GetMLTaskRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
