import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateBlueprintHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateBlueprintHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateBlueprint',
  postXAmzTargetAWSGlueUpdateBlueprintHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
