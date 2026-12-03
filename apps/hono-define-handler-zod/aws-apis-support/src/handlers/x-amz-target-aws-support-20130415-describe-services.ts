import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeServicesHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeServicesHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeServices',
  postXAmzTargetAWSSupport20130415DescribeServicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
