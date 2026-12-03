import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopPiiEntitiesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StopPiiEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopPiiEntitiesDetectionJob',
  postXAmzTargetComprehend20171127StopPiiEntitiesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
