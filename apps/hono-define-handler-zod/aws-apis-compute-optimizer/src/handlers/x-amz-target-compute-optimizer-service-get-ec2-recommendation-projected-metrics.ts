import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetEc2RecommendationProjectedMetricsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics',
    postXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
