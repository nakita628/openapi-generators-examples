import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceCreateExperienceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceCreateExperienceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.CreateExperience',
  postXAmzTargetAWSKendraFrontendServiceCreateExperienceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
