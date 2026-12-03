import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101WriteRecordsHandler } from '../routes'

export const xAmzTargetTimestream20181101WriteRecordsHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.WriteRecords',
  postXAmzTargetTimestream20181101WriteRecordsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
