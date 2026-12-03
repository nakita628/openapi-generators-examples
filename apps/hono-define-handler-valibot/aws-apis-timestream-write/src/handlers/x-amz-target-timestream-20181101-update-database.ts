import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101UpdateDatabaseHandler } from '../routes'

export const xAmzTargetTimestream20181101UpdateDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.UpdateDatabase',
  postXAmzTargetTimestream20181101UpdateDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
