import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
  postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
