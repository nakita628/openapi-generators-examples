import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202PutRecordsHandler } from '../routes'

export const xAmzTargetKinesis20131202PutRecordsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.PutRecords',
  postXAmzTargetKinesis20131202PutRecordsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
