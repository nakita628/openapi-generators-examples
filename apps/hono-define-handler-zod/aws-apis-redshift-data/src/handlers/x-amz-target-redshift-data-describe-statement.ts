import { Hono } from 'hono'
import { postXAmzTargetRedshiftDataDescribeStatementHandler } from '../routes'

export const xAmzTargetRedshiftDataDescribeStatementHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.DescribeStatement',
  postXAmzTargetRedshiftDataDescribeStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
