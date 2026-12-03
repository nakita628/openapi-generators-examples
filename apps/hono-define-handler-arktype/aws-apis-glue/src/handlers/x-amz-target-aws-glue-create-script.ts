import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateScriptHandler } from '../routes'

export const xAmzTargetAwsGlueCreateScriptHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateScript',
  postXAmzTargetAWSGlueCreateScriptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
