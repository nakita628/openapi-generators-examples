import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeFlywheelHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeFlywheelHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeFlywheel',
  postXAmzTargetComprehend20171127DescribeFlywheelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
