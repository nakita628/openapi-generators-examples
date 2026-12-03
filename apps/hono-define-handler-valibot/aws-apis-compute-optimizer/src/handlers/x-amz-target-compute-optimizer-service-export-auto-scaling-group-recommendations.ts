import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations',
    postXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
