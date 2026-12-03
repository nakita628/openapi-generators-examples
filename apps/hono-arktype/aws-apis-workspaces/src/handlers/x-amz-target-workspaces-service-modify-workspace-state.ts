import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifyWorkspaceStateRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceModifyWorkspaceStateHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceState',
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
      'x-amz-target': "'WorkspacesService.ModifyWorkspaceState'",
    }),
  ),
  sValidator('json', ModifyWorkspaceStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
