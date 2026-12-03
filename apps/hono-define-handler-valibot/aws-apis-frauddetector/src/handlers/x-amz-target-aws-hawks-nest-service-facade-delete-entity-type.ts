import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteEntityTypeHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteEntityTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEntityType',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEntityTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
