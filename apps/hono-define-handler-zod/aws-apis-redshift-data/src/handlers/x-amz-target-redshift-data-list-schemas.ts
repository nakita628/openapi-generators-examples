import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataListSchemasHandler } from '../routes'

export const xAmzTargetRedshiftDataListSchemasHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.ListSchemas',
  postXAmzTargetRedshiftDataListSchemasHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
