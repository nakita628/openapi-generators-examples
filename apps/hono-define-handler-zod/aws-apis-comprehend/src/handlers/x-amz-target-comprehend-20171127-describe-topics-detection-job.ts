import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeTopicsDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeTopicsDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeTopicsDetectionJob',
  postXAmzTargetComprehend20171127DescribeTopicsDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
