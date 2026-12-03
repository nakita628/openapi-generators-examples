import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCreateDetectorVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateDetectorVersion',
  postXAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
