import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateClassifierHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateClassifierHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateClassifier',
  postXAmzTargetAWSGlueUpdateClassifierHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
