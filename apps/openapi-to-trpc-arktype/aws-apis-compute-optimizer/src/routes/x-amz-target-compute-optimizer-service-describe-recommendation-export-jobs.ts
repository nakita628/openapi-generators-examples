import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeRecommendationExportJobsResponseSchema,
  JobFiltersSchema,
  JobIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'jobIds?': type(JobIdsSchema).and(
          type('unknown').describe(
            '<p>The identification numbers of the export jobs to return.</p> <p>An export job ID is returned when you create an export using the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions.</p> <p>All export jobs created in the last seven days are returned if this parameter is omitted.</p>',
          ),
        ),
        'filters?': type(JobFiltersSchema).and(
          type('unknown').describe(
            'An array of objects to specify a filter that returns a more specific list of export jobs.',
          ),
        ),
      }),
    )
    .output(DescribeRecommendationExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
