import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUpdateExperienceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUpdateExperienceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UpdateExperience',
  postXAmzTargetAWSKendraFrontendServiceUpdateExperienceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
