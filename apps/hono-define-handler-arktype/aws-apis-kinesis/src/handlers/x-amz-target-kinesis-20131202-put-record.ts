import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202PutRecordHandler } from '../routes'

export const xAmzTargetKinesis20131202PutRecordHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.PutRecord',
  postXAmzTargetKinesis20131202PutRecordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
