import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceMigrateWorkspaceHandler } from '../routes'

export const xAmzTargetWorkspacesServiceMigrateWorkspaceHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.MigrateWorkspace',
  postXAmzTargetWorkspacesServiceMigrateWorkspaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
