import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709GetPipelineStateHandler } from '../routes'

export const xAmzTargetCodePipeline20150709GetPipelineStateHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetPipelineState',
  postXAmzTargetCodePipeline20150709GetPipelineStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
