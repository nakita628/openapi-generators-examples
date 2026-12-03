import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetCustomEntityTypeHandler } from '../routes'

export const xAmzTargetAwsGlueGetCustomEntityTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCustomEntityType',
  postXAmzTargetAWSGlueGetCustomEntityTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
