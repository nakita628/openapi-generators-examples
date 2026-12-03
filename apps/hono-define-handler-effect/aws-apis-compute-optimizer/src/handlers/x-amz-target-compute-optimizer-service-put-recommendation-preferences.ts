import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServicePutRecommendationPreferencesHandler } from '../routes'

export const xAmzTargetComputeOptimizerServicePutRecommendationPreferencesHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
  postXAmzTargetComputeOptimizerServicePutRecommendationPreferencesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
