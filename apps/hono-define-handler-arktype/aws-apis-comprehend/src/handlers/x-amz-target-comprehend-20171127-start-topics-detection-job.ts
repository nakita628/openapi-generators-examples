import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartTopicsDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartTopicsDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartTopicsDetectionJob',
  postXAmzTargetComprehend20171127StartTopicsDetectionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
