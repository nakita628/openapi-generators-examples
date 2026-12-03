import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopDominantLanguageDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StopDominantLanguageDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopDominantLanguageDetectionJob',
  postXAmzTargetComprehend20171127StopDominantLanguageDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
