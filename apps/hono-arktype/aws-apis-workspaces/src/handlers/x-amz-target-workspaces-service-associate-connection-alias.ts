import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateConnectionAliasRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceAssociateConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.AssociateConnectionAlias'",
    }),
  ),
  sValidator('json', AssociateConnectionAliasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
