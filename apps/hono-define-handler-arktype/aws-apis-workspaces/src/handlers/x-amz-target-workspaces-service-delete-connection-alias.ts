import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDeleteConnectionAliasHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDeleteConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteConnectionAlias',
  postXAmzTargetWorkspacesServiceDeleteConnectionAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
