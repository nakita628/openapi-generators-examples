import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteFilterHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteFilterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteFilter',
  postXAmzTargetAmazonPersonalizeDeleteFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
