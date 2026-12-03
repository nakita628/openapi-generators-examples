import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteStoredQueryHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteStoredQueryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteStoredQuery',
  postXAmzTargetStarlingDoveServiceDeleteStoredQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
