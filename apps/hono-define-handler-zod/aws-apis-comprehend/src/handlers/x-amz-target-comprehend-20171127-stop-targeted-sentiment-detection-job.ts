import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StopTargetedSentimentDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopTargetedSentimentDetectionJob',
  postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
