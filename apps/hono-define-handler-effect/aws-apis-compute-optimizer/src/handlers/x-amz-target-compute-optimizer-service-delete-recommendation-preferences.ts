import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
    postXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
