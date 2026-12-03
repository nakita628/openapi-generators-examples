import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeEventsDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeEventsDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeEventsDetectionJob',
  postXAmzTargetComprehend20171127DescribeEventsDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
