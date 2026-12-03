import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus',
    postXAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
