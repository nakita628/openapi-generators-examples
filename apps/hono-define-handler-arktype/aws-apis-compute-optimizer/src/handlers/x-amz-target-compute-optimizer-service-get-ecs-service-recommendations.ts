import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetEcsServiceRecommendationsHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations',
  postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
