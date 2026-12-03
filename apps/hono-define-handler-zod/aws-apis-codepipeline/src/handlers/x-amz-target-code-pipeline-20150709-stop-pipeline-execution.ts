import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709StopPipelineExecutionHandler } from '../routes'

export const xAmzTargetCodePipeline20150709StopPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution',
  postXAmzTargetCodePipeline20150709StopPipelineExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
