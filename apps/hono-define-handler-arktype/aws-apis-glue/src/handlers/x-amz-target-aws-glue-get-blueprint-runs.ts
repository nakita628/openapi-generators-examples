import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetBlueprintRunsHandler } from '../routes'

export const xAmzTargetAwsGlueGetBlueprintRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetBlueprintRuns',
  postXAmzTargetAWSGlueGetBlueprintRunsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
