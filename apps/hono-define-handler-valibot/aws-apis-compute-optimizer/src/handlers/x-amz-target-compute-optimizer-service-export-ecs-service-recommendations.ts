import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceExportEcsServiceRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
    postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
