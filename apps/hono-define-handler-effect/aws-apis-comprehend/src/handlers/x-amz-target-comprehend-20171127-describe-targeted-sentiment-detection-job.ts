import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobHandler =
  new Hono().post(
    '/#X-Amz-Target=Comprehend_20171127.DescribeTargetedSentimentDetectionJob',
    postXAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
