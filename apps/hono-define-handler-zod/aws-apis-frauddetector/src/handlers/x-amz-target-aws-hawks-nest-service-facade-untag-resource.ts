import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUntagResourceHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UntagResource',
  postXAmzTargetAWSHawksNestServiceFacadeUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
