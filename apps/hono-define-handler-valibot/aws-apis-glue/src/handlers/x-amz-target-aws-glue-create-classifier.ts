import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateClassifierHandler } from '../routes'

export const xAmzTargetAwsGlueCreateClassifierHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateClassifier',
  postXAmzTargetAWSGlueCreateClassifierHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
