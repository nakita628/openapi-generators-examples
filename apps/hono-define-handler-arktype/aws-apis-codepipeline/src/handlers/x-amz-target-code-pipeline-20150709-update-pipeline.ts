import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709UpdatePipelineHandler } from '../routes'

export const xAmzTargetCodePipeline20150709UpdatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.UpdatePipeline',
  postXAmzTargetCodePipeline20150709UpdatePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
