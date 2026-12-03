import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceExportEc2InstanceRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations',
    postXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
