import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DisassociateConnectionAliasRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDisassociateConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkspacesService.DisassociateConnectionAlias'),
    }),
  ),
  sValidator('json', DisassociateConnectionAliasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
