import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListExperiencesHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListExperiencesHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListExperiences',
  postXAmzTargetAWSKendraFrontendServiceListExperiencesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
