import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteAliasRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeleteAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteAlias',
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
      'x-amz-target': "'WorkMailService.DeleteAlias'",
    }),
  ),
  sValidator('json', DeleteAliasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
