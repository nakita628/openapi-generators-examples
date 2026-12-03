import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateListHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateListHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateList',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
