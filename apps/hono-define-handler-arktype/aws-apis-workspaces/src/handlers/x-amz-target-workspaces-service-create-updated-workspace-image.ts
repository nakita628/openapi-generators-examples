import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
  postXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
