import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709GetPipelineExecutionHandler } from '../routes'

export const xAmzTargetCodePipeline20150709GetPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution',
  postXAmzTargetCodePipeline20150709GetPipelineExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
