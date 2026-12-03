import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopEventsDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StopEventsDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopEventsDetectionJob',
  postXAmzTargetComprehend20171127StopEventsDetectionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
