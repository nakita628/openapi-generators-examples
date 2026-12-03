import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteLabelHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteLabelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteLabel',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteLabelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
