import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateEventLabelHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateEventLabelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateEventLabel',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateEventLabelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
