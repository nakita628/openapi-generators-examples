import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceAssociateEntitiesToExperienceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience',
    postXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
