import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateVariableHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateVariable',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateVariableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
