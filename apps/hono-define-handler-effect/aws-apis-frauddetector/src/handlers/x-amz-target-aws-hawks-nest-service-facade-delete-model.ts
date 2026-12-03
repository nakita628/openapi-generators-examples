import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteModelHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModel',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
