import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifyClientPropertiesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifyClientPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyClientProperties',
  postXAmzTargetWorkspacesServiceModifyClientPropertiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
