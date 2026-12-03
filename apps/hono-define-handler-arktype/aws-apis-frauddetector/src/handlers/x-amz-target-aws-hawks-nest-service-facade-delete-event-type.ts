import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteEventTypeHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteEventTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventType',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
