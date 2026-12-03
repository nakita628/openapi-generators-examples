import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs',
    postXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
