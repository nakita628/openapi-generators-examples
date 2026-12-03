import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListTopicsDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListTopicsDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListTopicsDetectionJobs',
  postXAmzTargetComprehend20171127ListTopicsDetectionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
