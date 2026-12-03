import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataListStatementsHandler } from '../routes'

export const xAmzTargetRedshiftDataListStatementsHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.ListStatements',
  postXAmzTargetRedshiftDataListStatementsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
