import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709DeletePipelineHandler } from '../routes'

export const xAmzTargetCodePipeline20150709DeletePipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DeletePipeline',
  postXAmzTargetCodePipeline20150709DeletePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
