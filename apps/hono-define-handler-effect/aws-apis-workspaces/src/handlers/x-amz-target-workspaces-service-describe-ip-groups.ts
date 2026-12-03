import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeIpGroupsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeIpGroupsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeIpGroups',
  postXAmzTargetWorkspacesServiceDescribeIpGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
