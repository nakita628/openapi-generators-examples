import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709CreatePipelineHandler } from '../routes'

export const xAmzTargetCodePipeline20150709CreatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.CreatePipeline',
  postXAmzTargetCodePipeline20150709CreatePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
