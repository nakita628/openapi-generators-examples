import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeEntitiesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeEntitiesDetectionJob',
  postXAmzTargetComprehend20171127DescribeEntitiesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
