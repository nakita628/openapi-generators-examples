import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.ListTagsForResource',
  postXAmzTargetAWSHawksNestServiceFacadeListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
