import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchDeleteTableHandler } from '../routes'

export const xAmzTargetAwsGlueBatchDeleteTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchDeleteTable',
  postXAmzTargetAWSGlueBatchDeleteTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
