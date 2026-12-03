import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCheckSchemaVersionValidityHandler } from '../routes'

export const xAmzTargetAwsGlueCheckSchemaVersionValidityHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity',
  postXAmzTargetAWSGlueCheckSchemaVersionValidityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
