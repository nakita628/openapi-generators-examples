import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchDeleteTableVersionHandler } from '../routes'

export const xAmzTargetAwsGlueBatchDeleteTableVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchDeleteTableVersion',
  postXAmzTargetAWSGlueBatchDeleteTableVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
