import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202GetRecordsHandler } from '../routes'

export const xAmzTargetKinesis20131202GetRecordsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.GetRecords',
  postXAmzTargetKinesis20131202GetRecordsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
