import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopSentimentDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StopSentimentDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopSentimentDetectionJob',
  postXAmzTargetComprehend20171127StopSentimentDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
