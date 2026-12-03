import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeSentimentDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeSentimentDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeSentimentDetectionJob',
  postXAmzTargetComprehend20171127DescribeSentimentDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
