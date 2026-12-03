import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartEventsDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartEventsDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartEventsDetectionJob',
  postXAmzTargetComprehend20171127StartEventsDetectionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
