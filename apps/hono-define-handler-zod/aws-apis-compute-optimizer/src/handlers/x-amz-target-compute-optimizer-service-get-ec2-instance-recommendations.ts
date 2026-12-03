import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetEc2InstanceRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
    postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
