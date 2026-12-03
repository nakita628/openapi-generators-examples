import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateTableHandler } from '../routes'

export const xAmzTargetAwsGlueCreateTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateTable',
  postXAmzTargetAWSGlueCreateTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
