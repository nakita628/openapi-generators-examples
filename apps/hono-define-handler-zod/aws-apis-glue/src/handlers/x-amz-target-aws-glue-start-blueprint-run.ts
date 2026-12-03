import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartBlueprintRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartBlueprintRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartBlueprintRun',
  postXAmzTargetAWSGlueStartBlueprintRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
