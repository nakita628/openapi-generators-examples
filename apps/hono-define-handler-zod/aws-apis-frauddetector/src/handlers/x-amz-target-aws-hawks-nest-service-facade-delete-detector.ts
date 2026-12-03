import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteDetectorHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetector',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
