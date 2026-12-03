import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataCancelStatementHandler } from '../routes'

export const xAmzTargetRedshiftDataCancelStatementHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.CancelStatement',
  postXAmzTargetRedshiftDataCancelStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
