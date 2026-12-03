import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteListHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteListHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteList',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
