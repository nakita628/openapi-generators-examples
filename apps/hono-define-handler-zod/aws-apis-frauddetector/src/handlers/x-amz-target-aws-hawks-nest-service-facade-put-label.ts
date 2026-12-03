import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadePutLabelHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadePutLabelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutLabel',
  postXAmzTargetAWSHawksNestServiceFacadePutLabelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
