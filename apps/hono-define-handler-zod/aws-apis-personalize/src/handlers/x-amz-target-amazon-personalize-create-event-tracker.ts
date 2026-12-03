import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateEventTrackerHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateEventTrackerHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateEventTracker',
  postXAmzTargetAmazonPersonalizeCreateEventTrackerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
