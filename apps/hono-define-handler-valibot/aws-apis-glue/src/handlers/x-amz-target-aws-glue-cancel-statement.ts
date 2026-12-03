import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCancelStatementHandler } from '../routes'

export const xAmzTargetAwsGlueCancelStatementHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CancelStatement',
  postXAmzTargetAWSGlueCancelStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
