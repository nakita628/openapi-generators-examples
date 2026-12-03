import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifyAccountRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceModifyAccountHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyAccount',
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
      'x-amz-target': "'WorkspacesService.ModifyAccount'",
    }),
  ),
  sValidator('json', ModifyAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
