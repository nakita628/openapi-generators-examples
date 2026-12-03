import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetModelVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetModelVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetModelVersion',
  postXAmzTargetAWSHawksNestServiceFacadeGetModelVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
