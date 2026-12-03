import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDeleteConnectClientAddInHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDeleteConnectClientAddInHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
  postXAmzTargetWorkspacesServiceDeleteConnectClientAddInHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
