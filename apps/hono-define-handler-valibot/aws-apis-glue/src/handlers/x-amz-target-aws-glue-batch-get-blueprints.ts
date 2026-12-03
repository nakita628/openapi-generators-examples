import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetBlueprintsHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetBlueprintsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetBlueprints',
  postXAmzTargetAWSGlueBatchGetBlueprintsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
