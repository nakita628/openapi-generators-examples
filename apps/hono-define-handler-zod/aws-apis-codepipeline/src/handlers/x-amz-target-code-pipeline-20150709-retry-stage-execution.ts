import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709RetryStageExecutionHandler } from '../routes'

export const xAmzTargetCodePipeline20150709RetryStageExecutionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.RetryStageExecution',
  postXAmzTargetCodePipeline20150709RetryStageExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
