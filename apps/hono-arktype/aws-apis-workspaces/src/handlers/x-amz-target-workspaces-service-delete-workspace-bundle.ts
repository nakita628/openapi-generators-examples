import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteWorkspaceBundleRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDeleteWorkspaceBundleHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle',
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
      'x-amz-target': "'WorkspacesService.DeleteWorkspaceBundle'",
    }),
  ),
  sValidator('json', DeleteWorkspaceBundleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
