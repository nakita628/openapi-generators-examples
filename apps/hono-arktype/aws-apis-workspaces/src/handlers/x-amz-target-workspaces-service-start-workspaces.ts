import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartWorkspacesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceStartWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.StartWorkspaces',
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
      'x-amz-target': "'WorkspacesService.StartWorkspaces'",
    }),
  ),
  sValidator('json', StartWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
