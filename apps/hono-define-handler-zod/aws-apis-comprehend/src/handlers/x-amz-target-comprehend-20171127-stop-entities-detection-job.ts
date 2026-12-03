import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopEntitiesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StopEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopEntitiesDetectionJob',
  postXAmzTargetComprehend20171127StopEntitiesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
