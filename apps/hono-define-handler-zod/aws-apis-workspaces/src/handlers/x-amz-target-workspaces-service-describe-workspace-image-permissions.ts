import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
  postXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
