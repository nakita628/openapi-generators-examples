import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202ListTagsForStreamHandler } from '../routes'

export const xAmzTargetKinesis20131202ListTagsForStreamHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.ListTagsForStream',
  postXAmzTargetKinesis20131202ListTagsForStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
