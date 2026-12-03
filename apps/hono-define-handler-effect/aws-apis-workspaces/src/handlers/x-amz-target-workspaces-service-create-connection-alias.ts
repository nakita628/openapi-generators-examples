import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateConnectionAliasHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateConnectionAlias',
  postXAmzTargetWorkspacesServiceCreateConnectionAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
