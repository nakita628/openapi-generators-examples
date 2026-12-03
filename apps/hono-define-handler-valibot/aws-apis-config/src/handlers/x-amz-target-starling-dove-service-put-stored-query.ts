import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutStoredQueryHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutStoredQueryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutStoredQuery',
  postXAmzTargetStarlingDoveServicePutStoredQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
