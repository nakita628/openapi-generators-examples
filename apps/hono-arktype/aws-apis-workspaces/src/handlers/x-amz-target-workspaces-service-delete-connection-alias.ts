import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteConnectionAliasRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDeleteConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteConnectionAlias',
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
      'x-amz-target': "'WorkspacesService.DeleteConnectionAlias'",
    }),
  ),
  sValidator('json', DeleteConnectionAliasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
