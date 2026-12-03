import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDescribeDetectorHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDescribeDetectorHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeDetector',
  postXAmzTargetAWSHawksNestServiceFacadeDescribeDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
