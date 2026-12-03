import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeImportTasksFilterListSchema,
  DescribeImportTasksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasks: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(DescribeImportTasksFilterListSchema).and(
          type('unknown').describe(
            "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
          ),
        ),
      }),
    )
    .output(DescribeImportTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
