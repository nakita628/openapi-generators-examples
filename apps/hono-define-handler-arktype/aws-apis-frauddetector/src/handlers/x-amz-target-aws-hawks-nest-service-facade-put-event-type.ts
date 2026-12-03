import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadePutEventTypeHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadePutEventTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutEventType',
  postXAmzTargetAWSHawksNestServiceFacadePutEventTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
