import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetExternalModelsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetExternalModelsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetExternalModels',
  postXAmzTargetAWSHawksNestServiceFacadeGetExternalModelsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
