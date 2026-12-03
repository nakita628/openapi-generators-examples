import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDisassociateEntitiesFromExperienceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience',
    postXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
