import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709ListWebhooksHandler } from '../routes'

export const xAmzTargetCodePipeline20150709ListWebhooksHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListWebhooks',
  postXAmzTargetCodePipeline20150709ListWebhooksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
