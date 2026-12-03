import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartPiiEntitiesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartPiiEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartPiiEntitiesDetectionJob',
  postXAmzTargetComprehend20171127StartPiiEntitiesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
