import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifySamlPropertiesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifySamlPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifySamlProperties',
  postXAmzTargetWorkspacesServiceModifySamlPropertiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
