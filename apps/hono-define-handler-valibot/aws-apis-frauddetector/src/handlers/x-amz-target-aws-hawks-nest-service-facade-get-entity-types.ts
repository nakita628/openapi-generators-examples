import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypesHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetEntityTypesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEntityTypes',
  postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
