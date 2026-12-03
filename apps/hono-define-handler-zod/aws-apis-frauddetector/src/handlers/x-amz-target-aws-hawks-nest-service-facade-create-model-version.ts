import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCreateModelVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCreateModelVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModelVersion',
  postXAmzTargetAWSHawksNestServiceFacadeCreateModelVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
