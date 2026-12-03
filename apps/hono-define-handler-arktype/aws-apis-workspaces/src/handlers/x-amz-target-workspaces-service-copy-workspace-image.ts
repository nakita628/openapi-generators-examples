import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCopyWorkspaceImageHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCopyWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CopyWorkspaceImage',
  postXAmzTargetWorkspacesServiceCopyWorkspaceImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
