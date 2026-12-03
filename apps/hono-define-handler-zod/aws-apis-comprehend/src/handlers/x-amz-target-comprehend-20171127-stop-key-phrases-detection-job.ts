import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopKeyPhrasesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StopKeyPhrasesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopKeyPhrasesDetectionJob',
  postXAmzTargetComprehend20171127StopKeyPhrasesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
