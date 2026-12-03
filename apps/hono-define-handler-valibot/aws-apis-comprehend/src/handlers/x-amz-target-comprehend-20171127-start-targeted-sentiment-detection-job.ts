import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartTargetedSentimentDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartTargetedSentimentDetectionJobHandler =
  new Hono().post(
    '/#X-Amz-Target=Comprehend_20171127.StartTargetedSentimentDetectionJob',
    postXAmzTargetComprehend20171127StartTargetedSentimentDetectionJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
