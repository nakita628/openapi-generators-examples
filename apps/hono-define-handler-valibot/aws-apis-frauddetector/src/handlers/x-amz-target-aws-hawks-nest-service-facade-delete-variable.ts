import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteVariableHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteVariable',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteVariableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
