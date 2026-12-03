import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListKeyPhrasesDetectionJobs',
  postXAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
