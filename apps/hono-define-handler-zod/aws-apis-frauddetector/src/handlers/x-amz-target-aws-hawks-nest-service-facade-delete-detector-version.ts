import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteDetectorVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetectorVersion',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
