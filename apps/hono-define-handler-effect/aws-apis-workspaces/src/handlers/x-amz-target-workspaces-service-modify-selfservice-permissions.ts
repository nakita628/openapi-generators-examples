import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifySelfservicePermissionsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifySelfservicePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions',
  postXAmzTargetWorkspacesServiceModifySelfservicePermissionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
