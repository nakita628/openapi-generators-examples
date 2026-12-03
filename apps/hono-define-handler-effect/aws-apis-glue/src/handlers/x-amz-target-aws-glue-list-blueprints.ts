import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListBlueprintsHandler } from '../routes'

export const xAmzTargetAwsGlueListBlueprintsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListBlueprints',
  postXAmzTargetAWSGlueListBlueprintsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
