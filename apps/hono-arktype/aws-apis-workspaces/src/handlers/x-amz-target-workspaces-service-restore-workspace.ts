import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RestoreWorkspaceRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceRestoreWorkspaceHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RestoreWorkspace',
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
      'x-amz-target': "'WorkspacesService.RestoreWorkspace'",
    }),
  ),
  sValidator('json', RestoreWorkspaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
