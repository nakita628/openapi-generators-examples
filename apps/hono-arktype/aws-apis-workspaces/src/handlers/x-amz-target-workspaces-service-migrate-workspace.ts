import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MigrateWorkspaceRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceMigrateWorkspaceHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.MigrateWorkspace',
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
      'x-amz-target': "'WorkspacesService.MigrateWorkspace'",
    }),
  ),
  sValidator('json', MigrateWorkspaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
