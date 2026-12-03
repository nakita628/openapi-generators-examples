import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListExperienceEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities',
  postXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
