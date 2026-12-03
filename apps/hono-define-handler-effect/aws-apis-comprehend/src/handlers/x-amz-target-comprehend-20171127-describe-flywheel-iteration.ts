import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeFlywheelIterationHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeFlywheelIterationHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeFlywheelIteration',
  postXAmzTargetComprehend20171127DescribeFlywheelIterationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
