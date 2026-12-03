import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202AddTagsToStreamHandler } from '../routes'

export const xAmzTargetKinesis20131202AddTagsToStreamHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.AddTagsToStream',
  postXAmzTargetKinesis20131202AddTagsToStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
