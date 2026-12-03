import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartEntitiesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartEntitiesDetectionJob',
  postXAmzTargetComprehend20171127StartEntitiesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
