import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceAssociatePersonasToEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities',
  postXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
