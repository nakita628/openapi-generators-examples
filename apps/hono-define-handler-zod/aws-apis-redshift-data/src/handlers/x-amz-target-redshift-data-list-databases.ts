import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataListDatabasesHandler } from '../routes'

export const xAmzTargetRedshiftDataListDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.ListDatabases',
  postXAmzTargetRedshiftDataListDatabasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
