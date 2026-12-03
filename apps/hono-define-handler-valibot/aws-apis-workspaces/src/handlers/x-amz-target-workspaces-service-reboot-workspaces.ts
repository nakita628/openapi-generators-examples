import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceRebootWorkspacesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceRebootWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RebootWorkspaces',
  postXAmzTargetWorkspacesServiceRebootWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
