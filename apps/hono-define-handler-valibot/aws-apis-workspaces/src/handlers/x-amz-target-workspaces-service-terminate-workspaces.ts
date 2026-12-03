import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceTerminateWorkspacesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceTerminateWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.TerminateWorkspaces',
  postXAmzTargetWorkspacesServiceTerminateWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
