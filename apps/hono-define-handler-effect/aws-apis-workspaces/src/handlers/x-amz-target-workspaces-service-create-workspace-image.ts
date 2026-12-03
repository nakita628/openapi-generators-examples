import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateWorkspaceImageHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateWorkspaceImage',
  postXAmzTargetWorkspacesServiceCreateWorkspaceImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
