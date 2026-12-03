import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709AcknowledgeJobHandler } from '../routes'

export const xAmzTargetCodePipeline20150709AcknowledgeJobHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob',
  postXAmzTargetCodePipeline20150709AcknowledgeJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
