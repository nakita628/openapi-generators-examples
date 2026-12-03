import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeExperienceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeExperienceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeExperience',
  postXAmzTargetAWSKendraFrontendServiceDescribeExperienceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
