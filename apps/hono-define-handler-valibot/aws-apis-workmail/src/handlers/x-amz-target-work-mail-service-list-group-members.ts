import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListGroupMembersHandler } from '../routes'

export const xAmzTargetWorkMailServiceListGroupMembersHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListGroupMembers',
  postXAmzTargetWorkMailServiceListGroupMembersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
