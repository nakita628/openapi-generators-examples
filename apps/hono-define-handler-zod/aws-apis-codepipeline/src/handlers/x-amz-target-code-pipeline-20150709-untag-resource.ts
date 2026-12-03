import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709UntagResourceHandler } from '../routes'

export const xAmzTargetCodePipeline20150709UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.UntagResource',
  postXAmzTargetCodePipeline20150709UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
