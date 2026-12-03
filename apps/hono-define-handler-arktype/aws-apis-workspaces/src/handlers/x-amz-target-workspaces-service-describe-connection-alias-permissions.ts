import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions',
  postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
