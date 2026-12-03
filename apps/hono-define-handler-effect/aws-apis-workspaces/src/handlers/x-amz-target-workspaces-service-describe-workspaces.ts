import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeWorkspacesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaces',
  postXAmzTargetWorkspacesServiceDescribeWorkspacesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
