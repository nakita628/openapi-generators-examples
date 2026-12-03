import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListPiiEntitiesDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListPiiEntitiesDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListPiiEntitiesDetectionJobs',
  postXAmzTargetComprehend20171127ListPiiEntitiesDetectionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
