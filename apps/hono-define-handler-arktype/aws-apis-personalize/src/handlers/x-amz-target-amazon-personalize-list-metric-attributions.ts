import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListMetricAttributionsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListMetricAttributionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributions',
  postXAmzTargetAmazonPersonalizeListMetricAttributionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
