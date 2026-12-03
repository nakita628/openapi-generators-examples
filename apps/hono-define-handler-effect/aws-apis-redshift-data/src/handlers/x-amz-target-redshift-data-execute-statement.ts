import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataExecuteStatementHandler } from '../routes'

export const xAmzTargetRedshiftDataExecuteStatementHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.ExecuteStatement',
  postXAmzTargetRedshiftDataExecuteStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
