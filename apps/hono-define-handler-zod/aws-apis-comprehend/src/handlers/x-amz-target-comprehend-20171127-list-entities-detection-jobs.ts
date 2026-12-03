import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListEntitiesDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListEntitiesDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListEntitiesDetectionJobs',
  postXAmzTargetComprehend20171127ListEntitiesDetectionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
