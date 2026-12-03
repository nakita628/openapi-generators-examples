import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataBatchExecuteStatementHandler } from '../routes'

export const xAmzTargetRedshiftDataBatchExecuteStatementHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.BatchExecuteStatement',
  postXAmzTargetRedshiftDataBatchExecuteStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
