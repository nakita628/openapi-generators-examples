import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDescribeModelVersionsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDescribeModelVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeModelVersions',
  postXAmzTargetAWSHawksNestServiceFacadeDescribeModelVersionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
