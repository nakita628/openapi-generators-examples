import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateBlueprintHandler } from '../routes'

export const xAmzTargetAwsGlueCreateBlueprintHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateBlueprint',
  postXAmzTargetAWSGlueCreateBlueprintHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
