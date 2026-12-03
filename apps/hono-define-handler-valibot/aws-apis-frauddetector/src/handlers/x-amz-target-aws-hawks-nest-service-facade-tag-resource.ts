import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeTagResourceHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.TagResource',
  postXAmzTargetAWSHawksNestServiceFacadeTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
