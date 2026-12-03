import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListTagsForResource',
  postXAmzTargetStarlingDoveServiceListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
