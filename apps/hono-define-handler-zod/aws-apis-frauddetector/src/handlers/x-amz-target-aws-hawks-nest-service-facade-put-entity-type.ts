import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadePutEntityTypeHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadePutEntityTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutEntityType',
  postXAmzTargetAWSHawksNestServiceFacadePutEntityTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
