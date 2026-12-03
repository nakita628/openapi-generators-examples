import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateStandbyWorkspacesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceCreateStandbyWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces',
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
      'x-amz-target': "'WorkspacesService.CreateStandbyWorkspaces'",
    }),
  ),
  sValidator('json', CreateStandbyWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
