import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataListTablesHandler } from '../routes'

export const xAmzTargetRedshiftDataListTablesHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.ListTables',
  postXAmzTargetRedshiftDataListTablesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
