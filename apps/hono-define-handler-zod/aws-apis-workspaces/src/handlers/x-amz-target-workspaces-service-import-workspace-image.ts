import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceImportWorkspaceImageHandler } from '../routes'

export const xAmzTargetWorkspacesServiceImportWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ImportWorkspaceImage',
  postXAmzTargetWorkspacesServiceImportWorkspaceImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
