import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateWorkspacesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateWorkspaces',
  postXAmzTargetWorkspacesServiceCreateWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
