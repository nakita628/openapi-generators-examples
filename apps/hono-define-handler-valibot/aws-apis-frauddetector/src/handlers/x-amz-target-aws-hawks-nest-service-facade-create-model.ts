import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCreateModelHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCreateModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModel',
  postXAmzTargetAWSHawksNestServiceFacadeCreateModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
