import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PutWebhookHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PutWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutWebhook',
  postXAmzTargetCodePipeline20150709PutWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
