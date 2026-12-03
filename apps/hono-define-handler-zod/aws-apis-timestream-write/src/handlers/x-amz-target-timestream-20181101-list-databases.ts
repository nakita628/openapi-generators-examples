import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101ListDatabasesHandler } from '../routes'

export const xAmzTargetTimestream20181101ListDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.ListDatabases',
  postXAmzTargetTimestream20181101ListDatabasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
