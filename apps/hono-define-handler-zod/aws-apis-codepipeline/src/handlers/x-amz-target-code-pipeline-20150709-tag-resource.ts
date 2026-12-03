import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709TagResourceHandler } from '../routes'

export const xAmzTargetCodePipeline20150709TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.TagResource',
  postXAmzTargetCodePipeline20150709TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
