import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteCustomEntityTypeHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteCustomEntityTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteCustomEntityType',
  postXAmzTargetAWSGlueDeleteCustomEntityTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
