import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101ListTablesHandler } from '../routes'

export const xAmzTargetTimestream20181101ListTablesHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.ListTables',
  postXAmzTargetTimestream20181101ListTablesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
