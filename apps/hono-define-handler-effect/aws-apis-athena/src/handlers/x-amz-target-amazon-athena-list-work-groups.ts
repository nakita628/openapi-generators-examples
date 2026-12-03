import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListWorkGroupsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListWorkGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
  postXAmzTargetAmazonAthenaListWorkGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
