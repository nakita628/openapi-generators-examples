import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListTargetedSentimentDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListTargetedSentimentDetectionJobsHandler =
  new Hono().post(
    '/#X-Amz-Target=Comprehend_20171127.ListTargetedSentimentDetectionJobs',
    postXAmzTargetComprehend20171127ListTargetedSentimentDetectionJobsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
