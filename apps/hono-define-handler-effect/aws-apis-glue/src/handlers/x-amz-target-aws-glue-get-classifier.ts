import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetClassifierHandler } from '../routes'

export const xAmzTargetAwsGlueGetClassifierHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetClassifier',
  postXAmzTargetAWSGlueGetClassifierHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
