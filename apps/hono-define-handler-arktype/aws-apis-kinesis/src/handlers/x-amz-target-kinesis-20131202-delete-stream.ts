import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202DeleteStreamHandler } from '../routes'

export const xAmzTargetKinesis20131202DeleteStreamHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DeleteStream',
  postXAmzTargetKinesis20131202DeleteStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
