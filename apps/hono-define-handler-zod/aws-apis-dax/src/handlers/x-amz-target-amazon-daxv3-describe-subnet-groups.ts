import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DescribeSubnetGroupsHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DescribeSubnetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
  postXAmzTargetAmazonDAXV3DescribeSubnetGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
