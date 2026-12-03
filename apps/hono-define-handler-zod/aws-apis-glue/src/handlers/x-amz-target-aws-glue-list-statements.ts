import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListStatementsHandler } from '../routes'

export const xAmzTargetAwsGlueListStatementsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListStatements',
  postXAmzTargetAWSGlueListStatementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
