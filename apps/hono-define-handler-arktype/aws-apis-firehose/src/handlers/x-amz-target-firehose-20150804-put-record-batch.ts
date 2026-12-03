import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804PutRecordBatchHandler } from '../routes'

export const xAmzTargetFirehose20150804PutRecordBatchHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.PutRecordBatch',
  postXAmzTargetFirehose20150804PutRecordBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
