import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListDominantLanguageDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListDominantLanguageDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListDominantLanguageDetectionJobs',
  postXAmzTargetComprehend20171127ListDominantLanguageDetectionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
