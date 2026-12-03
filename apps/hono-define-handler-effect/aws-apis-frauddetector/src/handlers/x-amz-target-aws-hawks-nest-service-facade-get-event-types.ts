import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetEventTypesHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetEventTypesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventTypes',
  postXAmzTargetAWSHawksNestServiceFacadeGetEventTypesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
