import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetEventHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetEventHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEvent',
  postXAmzTargetAWSHawksNestServiceFacadeGetEventHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
