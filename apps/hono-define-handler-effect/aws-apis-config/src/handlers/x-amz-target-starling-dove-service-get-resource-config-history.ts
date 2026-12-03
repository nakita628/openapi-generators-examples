import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetResourceConfigHistoryHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetResourceConfigHistoryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory',
  postXAmzTargetStarlingDoveServiceGetResourceConfigHistoryHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
