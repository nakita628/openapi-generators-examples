import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006CreateWebhookHandler } from '../routes'

export const xAmzTargetCodeBuild20161006CreateWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.CreateWebhook',
  postXAmzTargetCodeBuild20161006CreateWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
