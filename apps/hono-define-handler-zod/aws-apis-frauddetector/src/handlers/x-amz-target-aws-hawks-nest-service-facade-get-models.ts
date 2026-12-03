import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetModelsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetModelsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetModels',
  postXAmzTargetAWSHawksNestServiceFacadeGetModelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
