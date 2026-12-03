import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteEventTrackerHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteEventTrackerHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteEventTracker',
  postXAmzTargetAmazonPersonalizeDeleteEventTrackerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
