import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709GetJobDetailsHandler } from '../routes'

export const xAmzTargetCodePipeline20150709GetJobDetailsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetJobDetails',
  postXAmzTargetCodePipeline20150709GetJobDetailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
