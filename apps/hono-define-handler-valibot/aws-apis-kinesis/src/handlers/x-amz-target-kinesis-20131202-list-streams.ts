import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202ListStreamsHandler } from '../routes'

export const xAmzTargetKinesis20131202ListStreamsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.ListStreams',
  postXAmzTargetKinesis20131202ListStreamsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
