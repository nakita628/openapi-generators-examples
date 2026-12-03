import { Hono } from 'hono'
import { postXAmzTargetDataPipelineEvaluateExpressionHandler } from '../routes'

export const xAmzTargetDataPipelineEvaluateExpressionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.EvaluateExpression',
  postXAmzTargetDataPipelineEvaluateExpressionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
