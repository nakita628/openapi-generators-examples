import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeSeverityLevelsHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeSeverityLevelsHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels',
  postXAmzTargetAWSSupport20130415DescribeSeverityLevelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
