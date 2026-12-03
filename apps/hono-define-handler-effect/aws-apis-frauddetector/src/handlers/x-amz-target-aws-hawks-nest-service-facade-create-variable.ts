import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCreateVariableHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCreateVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateVariable',
  postXAmzTargetAWSHawksNestServiceFacadeCreateVariableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
