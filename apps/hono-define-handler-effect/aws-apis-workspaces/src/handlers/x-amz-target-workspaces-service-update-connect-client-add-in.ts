import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceUpdateConnectClientAddInHandler } from '../routes'

export const xAmzTargetWorkspacesServiceUpdateConnectClientAddInHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn',
  postXAmzTargetWorkspacesServiceUpdateConnectClientAddInHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
