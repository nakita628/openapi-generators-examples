import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DescribeParameterGroupsHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DescribeParameterGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
  postXAmzTargetAmazonDAXV3DescribeParameterGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
