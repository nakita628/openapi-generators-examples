import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations',
    postXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
