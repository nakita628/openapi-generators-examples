import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetListElementsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetListElementsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListElements',
  postXAmzTargetAWSHawksNestServiceFacadeGetListElementsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
