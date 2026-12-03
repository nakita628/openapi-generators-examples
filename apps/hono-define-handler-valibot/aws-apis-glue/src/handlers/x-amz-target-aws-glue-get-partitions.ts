import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetPartitionsHandler } from '../routes'

export const xAmzTargetAwsGlueGetPartitionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetPartitions',
  postXAmzTargetAWSGlueGetPartitionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
