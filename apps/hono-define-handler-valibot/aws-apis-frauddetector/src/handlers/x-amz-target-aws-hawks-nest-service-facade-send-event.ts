import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeSendEventHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeSendEventHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.SendEvent',
  postXAmzTargetAWSHawksNestServiceFacadeSendEventHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
