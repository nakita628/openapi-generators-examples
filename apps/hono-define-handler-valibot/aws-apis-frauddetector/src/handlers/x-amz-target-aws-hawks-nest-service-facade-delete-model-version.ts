import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteModelVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteModelVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModelVersion',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteModelVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
