import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101DeleteDatabaseHandler } from '../routes'

export const xAmzTargetTimestream20181101DeleteDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DeleteDatabase',
  postXAmzTargetTimestream20181101DeleteDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
