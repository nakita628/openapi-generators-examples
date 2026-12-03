import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709GetPipelineHandler } from '../routes'

export const xAmzTargetCodePipeline20150709GetPipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetPipeline',
  postXAmzTargetCodePipeline20150709GetPipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
