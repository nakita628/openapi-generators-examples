import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceStopWorkspacesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceStopWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.StopWorkspaces',
  postXAmzTargetWorkspacesServiceStopWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
