import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceAssociateConnectionAliasHandler } from '../routes'

export const xAmzTargetWorkspacesServiceAssociateConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
  postXAmzTargetWorkspacesServiceAssociateConnectionAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
