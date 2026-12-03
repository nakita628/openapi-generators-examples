import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetStoredQueryHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetStoredQueryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetStoredQuery',
  postXAmzTargetStarlingDoveServiceGetStoredQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
