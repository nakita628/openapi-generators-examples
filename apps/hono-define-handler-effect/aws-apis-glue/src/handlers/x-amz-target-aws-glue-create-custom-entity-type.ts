import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateCustomEntityTypeHandler } from '../routes'

export const xAmzTargetAwsGlueCreateCustomEntityTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateCustomEntityType',
  postXAmzTargetAWSGlueCreateCustomEntityTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
