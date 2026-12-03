import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteEventHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteEventHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEvent',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
