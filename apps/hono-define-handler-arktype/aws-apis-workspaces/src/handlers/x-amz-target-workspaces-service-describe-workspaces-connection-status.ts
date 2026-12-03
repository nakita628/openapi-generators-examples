import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
  postXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
