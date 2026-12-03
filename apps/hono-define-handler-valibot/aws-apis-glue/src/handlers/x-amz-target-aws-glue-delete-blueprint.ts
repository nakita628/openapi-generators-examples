import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteBlueprintHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteBlueprintHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteBlueprint',
  postXAmzTargetAWSGlueDeleteBlueprintHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
