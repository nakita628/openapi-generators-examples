import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709DeleteWebhookHandler } from '../routes'

export const xAmzTargetCodePipeline20150709DeleteWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DeleteWebhook',
  postXAmzTargetCodePipeline20150709DeleteWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
