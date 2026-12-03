import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetTableHandler } from '../routes'

export const xAmzTargetAwsGlueGetTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetTable',
  postXAmzTargetAWSGlueGetTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
