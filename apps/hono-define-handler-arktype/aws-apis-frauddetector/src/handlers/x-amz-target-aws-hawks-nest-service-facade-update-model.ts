import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateModelHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModel',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
