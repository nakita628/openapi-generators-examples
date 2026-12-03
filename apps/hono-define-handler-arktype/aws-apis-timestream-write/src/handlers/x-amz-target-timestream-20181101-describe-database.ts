import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101DescribeDatabaseHandler } from '../routes'

export const xAmzTargetTimestream20181101DescribeDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DescribeDatabase',
  postXAmzTargetTimestream20181101DescribeDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
