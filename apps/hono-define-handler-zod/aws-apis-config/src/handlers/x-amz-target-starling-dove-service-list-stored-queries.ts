import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceListStoredQueriesHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceListStoredQueriesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListStoredQueries',
  postXAmzTargetStarlingDoveServiceListStoredQueriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
