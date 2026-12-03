import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteTableHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteTable',
  postXAmzTargetAWSGlueDeleteTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
