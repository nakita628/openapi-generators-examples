import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDisassociateConnectionAliasHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDisassociateConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
  postXAmzTargetWorkspacesServiceDisassociateConnectionAliasHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
