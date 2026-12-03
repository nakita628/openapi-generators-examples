import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeResourcePolicyHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeResourcePolicy',
  postXAmzTargetComprehend20171127DescribeResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
