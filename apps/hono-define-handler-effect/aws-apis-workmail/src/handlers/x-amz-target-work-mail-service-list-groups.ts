import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListGroupsHandler } from '../routes'

export const xAmzTargetWorkMailServiceListGroupsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListGroups',
  postXAmzTargetWorkMailServiceListGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
