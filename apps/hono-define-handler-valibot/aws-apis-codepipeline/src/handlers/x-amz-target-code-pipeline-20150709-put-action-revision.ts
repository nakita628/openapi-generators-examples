import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PutActionRevisionHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PutActionRevisionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutActionRevision',
  postXAmzTargetCodePipeline20150709PutActionRevisionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
