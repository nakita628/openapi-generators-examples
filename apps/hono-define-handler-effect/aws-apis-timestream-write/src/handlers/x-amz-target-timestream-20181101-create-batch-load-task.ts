import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101CreateBatchLoadTaskHandler } from '../routes'

export const xAmzTargetTimestream20181101CreateBatchLoadTaskHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask',
  postXAmzTargetTimestream20181101CreateBatchLoadTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
