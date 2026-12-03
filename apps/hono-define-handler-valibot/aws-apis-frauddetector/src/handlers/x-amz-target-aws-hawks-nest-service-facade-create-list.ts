import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCreateListHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCreateListHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateList',
  postXAmzTargetAWSHawksNestServiceFacadeCreateListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
