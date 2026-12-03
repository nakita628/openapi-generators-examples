import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetRecommendationPreferencesHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
  postXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
