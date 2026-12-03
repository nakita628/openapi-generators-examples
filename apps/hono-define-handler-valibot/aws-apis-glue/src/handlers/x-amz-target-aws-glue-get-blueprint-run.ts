import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetBlueprintRunHandler } from '../routes'

export const xAmzTargetAwsGlueGetBlueprintRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetBlueprintRun',
  postXAmzTargetAWSGlueGetBlueprintRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
