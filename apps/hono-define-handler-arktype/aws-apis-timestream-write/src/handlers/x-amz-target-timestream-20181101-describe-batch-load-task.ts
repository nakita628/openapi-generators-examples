import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101DescribeBatchLoadTaskHandler } from '../routes'

export const xAmzTargetTimestream20181101DescribeBatchLoadTaskHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask',
  postXAmzTargetTimestream20181101DescribeBatchLoadTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
