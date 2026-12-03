import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchDeleteConnectionHandler } from '../routes'

export const xAmzTargetAwsGlueBatchDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchDeleteConnection',
  postXAmzTargetAWSGlueBatchDeleteConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
