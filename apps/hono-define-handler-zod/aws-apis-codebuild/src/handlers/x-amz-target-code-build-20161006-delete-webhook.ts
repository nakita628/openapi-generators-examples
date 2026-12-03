import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DeleteWebhookHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DeleteWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteWebhook',
  postXAmzTargetCodeBuild20161006DeleteWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
