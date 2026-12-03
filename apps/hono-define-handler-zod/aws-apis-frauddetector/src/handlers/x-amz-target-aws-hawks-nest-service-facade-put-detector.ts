import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadePutDetectorHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadePutDetectorHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutDetector',
  postXAmzTargetAWSHawksNestServiceFacadePutDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
