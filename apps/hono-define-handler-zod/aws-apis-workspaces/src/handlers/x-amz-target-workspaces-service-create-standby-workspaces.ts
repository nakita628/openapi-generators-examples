import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateStandbyWorkspacesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateStandbyWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces',
  postXAmzTargetWorkspacesServiceCreateStandbyWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
