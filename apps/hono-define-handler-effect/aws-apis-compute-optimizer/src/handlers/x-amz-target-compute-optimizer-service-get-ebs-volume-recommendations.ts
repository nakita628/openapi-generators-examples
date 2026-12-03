import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetEbsVolumeRecommendationsHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations',
  postXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
