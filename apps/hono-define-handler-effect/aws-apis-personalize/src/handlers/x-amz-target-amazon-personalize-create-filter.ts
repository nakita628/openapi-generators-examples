import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateFilterHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateFilterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateFilter',
  postXAmzTargetAmazonPersonalizeCreateFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
