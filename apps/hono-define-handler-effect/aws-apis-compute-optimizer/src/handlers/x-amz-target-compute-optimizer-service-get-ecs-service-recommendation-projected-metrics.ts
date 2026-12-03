import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetEcsServiceRecommendationProjectedMetricsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
    postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
