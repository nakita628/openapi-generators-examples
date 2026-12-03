import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartKeyPhrasesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartKeyPhrasesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartKeyPhrasesDetectionJob',
  postXAmzTargetComprehend20171127StartKeyPhrasesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
