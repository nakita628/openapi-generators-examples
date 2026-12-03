import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetBlueprintHandler } from '../routes'

export const xAmzTargetAwsGlueGetBlueprintHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetBlueprint',
  postXAmzTargetAWSGlueGetBlueprintHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
