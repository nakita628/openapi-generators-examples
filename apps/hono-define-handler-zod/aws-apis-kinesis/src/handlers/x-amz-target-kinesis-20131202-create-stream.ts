import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202CreateStreamHandler } from '../routes'

export const xAmzTargetKinesis20131202CreateStreamHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.CreateStream',
  postXAmzTargetKinesis20131202CreateStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
