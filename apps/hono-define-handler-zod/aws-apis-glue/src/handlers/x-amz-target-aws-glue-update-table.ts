import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateTableHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateTable',
  postXAmzTargetAWSGlueUpdateTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
