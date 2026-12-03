import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetSchemaByDefinitionHandler } from '../routes'

export const xAmzTargetAwsGlueGetSchemaByDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSchemaByDefinition',
  postXAmzTargetAWSGlueGetSchemaByDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
