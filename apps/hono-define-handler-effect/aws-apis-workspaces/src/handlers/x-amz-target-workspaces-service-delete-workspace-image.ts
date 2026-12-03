import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDeleteWorkspaceImageHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDeleteWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage',
  postXAmzTargetWorkspacesServiceDeleteWorkspaceImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
