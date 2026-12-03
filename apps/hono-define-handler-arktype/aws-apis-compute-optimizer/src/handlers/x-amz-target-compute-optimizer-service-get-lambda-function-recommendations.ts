import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
    postXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
