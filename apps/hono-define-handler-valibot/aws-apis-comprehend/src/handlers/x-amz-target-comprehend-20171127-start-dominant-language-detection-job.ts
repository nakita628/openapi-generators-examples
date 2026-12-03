import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartDominantLanguageDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartDominantLanguageDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartDominantLanguageDetectionJob',
  postXAmzTargetComprehend20171127StartDominantLanguageDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
