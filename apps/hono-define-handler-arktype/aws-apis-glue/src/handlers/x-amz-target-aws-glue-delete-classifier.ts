import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteClassifierHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteClassifierHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteClassifier',
  postXAmzTargetAWSGlueDeleteClassifierHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
