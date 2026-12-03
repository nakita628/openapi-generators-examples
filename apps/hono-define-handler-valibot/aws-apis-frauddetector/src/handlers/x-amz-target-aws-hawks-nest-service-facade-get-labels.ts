import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetLabelsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetLabelsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetLabels',
  postXAmzTargetAWSHawksNestServiceFacadeGetLabelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
