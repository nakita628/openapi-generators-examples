import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101ResumeBatchLoadTaskHandler } from '../routes'

export const xAmzTargetTimestream20181101ResumeBatchLoadTaskHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask',
  postXAmzTargetTimestream20181101ResumeBatchLoadTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
