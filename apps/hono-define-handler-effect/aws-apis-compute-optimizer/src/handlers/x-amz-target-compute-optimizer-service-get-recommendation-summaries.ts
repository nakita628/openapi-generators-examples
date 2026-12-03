import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetRecommendationSummariesHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetRecommendationSummariesHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries',
  postXAmzTargetComputeOptimizerServiceGetRecommendationSummariesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
