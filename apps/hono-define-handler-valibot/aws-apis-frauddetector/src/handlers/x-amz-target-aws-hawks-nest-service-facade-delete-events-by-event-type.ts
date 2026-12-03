import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventTypeHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteEventsByEventTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventsByEventType',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
