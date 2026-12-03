import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartSentimentDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartSentimentDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartSentimentDetectionJob',
  postXAmzTargetComprehend20171127StartSentimentDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
