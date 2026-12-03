import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListEventsDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListEventsDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListEventsDetectionJobs',
  postXAmzTargetComprehend20171127ListEventsDetectionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
