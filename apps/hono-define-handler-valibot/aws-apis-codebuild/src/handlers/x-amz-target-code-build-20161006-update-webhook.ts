import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006UpdateWebhookHandler } from '../routes'

export const xAmzTargetCodeBuild20161006UpdateWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.UpdateWebhook',
  postXAmzTargetCodeBuild20161006UpdateWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
