import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
    postXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
