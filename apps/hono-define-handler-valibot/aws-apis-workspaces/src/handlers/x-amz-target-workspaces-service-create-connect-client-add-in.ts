import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateConnectClientAddInHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateConnectClientAddInHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn',
  postXAmzTargetWorkspacesServiceCreateConnectClientAddInHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
