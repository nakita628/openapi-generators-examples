import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateWorkspaceBundleRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceCreateWorkspaceBundleHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle',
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
      'x-amz-target': "'WorkspacesService.CreateWorkspaceBundle'",
    }),
  ),
  sValidator('json', CreateWorkspaceBundleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
