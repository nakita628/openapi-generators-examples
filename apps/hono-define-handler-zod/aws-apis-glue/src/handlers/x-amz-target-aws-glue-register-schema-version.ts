import { Hono } from 'hono'
import { postXAmzTargetAWSGlueRegisterSchemaVersionHandler } from '../routes'

export const xAmzTargetAwsGlueRegisterSchemaVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.RegisterSchemaVersion',
  postXAmzTargetAWSGlueRegisterSchemaVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
