import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListSentimentDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListSentimentDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListSentimentDetectionJobs',
  postXAmzTargetComprehend20171127ListSentimentDetectionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
