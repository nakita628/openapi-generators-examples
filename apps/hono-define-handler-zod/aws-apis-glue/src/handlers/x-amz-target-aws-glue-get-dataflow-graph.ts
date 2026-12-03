import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDataflowGraphHandler } from '../routes'

export const xAmzTargetAwsGlueGetDataflowGraphHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataflowGraph',
  postXAmzTargetAWSGlueGetDataflowGraphHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
