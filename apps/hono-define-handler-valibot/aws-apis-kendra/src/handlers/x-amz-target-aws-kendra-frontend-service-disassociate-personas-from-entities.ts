import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDisassociatePersonasFromEntitiesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities',
    postXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
