import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListEventTrackersHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListEventTrackersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListEventTrackers',
  postXAmzTargetAmazonPersonalizeListEventTrackersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
