import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804PutRecordHandler } from '../routes'

export const xAmzTargetFirehose20150804PutRecordHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.PutRecord',
  postXAmzTargetFirehose20150804PutRecordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
