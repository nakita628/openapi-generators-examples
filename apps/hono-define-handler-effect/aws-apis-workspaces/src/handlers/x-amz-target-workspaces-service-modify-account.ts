import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifyAccountHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifyAccountHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyAccount',
  postXAmzTargetWorkspacesServiceModifyAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
