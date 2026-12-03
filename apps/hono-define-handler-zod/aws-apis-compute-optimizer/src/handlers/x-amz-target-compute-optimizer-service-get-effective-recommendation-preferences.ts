import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
    postXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
