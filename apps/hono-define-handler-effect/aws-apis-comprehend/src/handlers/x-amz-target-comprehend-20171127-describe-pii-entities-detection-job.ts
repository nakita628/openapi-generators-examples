import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribePiiEntitiesDetectionJob',
  postXAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
