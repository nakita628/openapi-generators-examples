import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionHandler } from '../routes'

export const xAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission',
  postXAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
