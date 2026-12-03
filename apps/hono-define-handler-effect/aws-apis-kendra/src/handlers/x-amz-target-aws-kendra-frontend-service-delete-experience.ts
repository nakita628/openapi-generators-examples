import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDeleteExperienceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDeleteExperienceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DeleteExperience',
  postXAmzTargetAWSKendraFrontendServiceDeleteExperienceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
