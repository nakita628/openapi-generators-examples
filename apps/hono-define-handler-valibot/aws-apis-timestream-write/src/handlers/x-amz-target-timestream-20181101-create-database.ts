import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101CreateDatabaseHandler } from '../routes'

export const xAmzTargetTimestream20181101CreateDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.CreateDatabase',
  postXAmzTargetTimestream20181101CreateDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
