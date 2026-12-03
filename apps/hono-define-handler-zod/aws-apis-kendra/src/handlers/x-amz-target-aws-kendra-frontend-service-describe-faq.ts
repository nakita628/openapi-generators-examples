import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeFaqHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeFaqHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeFaq',
  postXAmzTargetAWSKendraFrontendServiceDescribeFaqHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
