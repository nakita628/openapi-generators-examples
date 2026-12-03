import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateUpdatedWorkspaceImageRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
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
      'x-amz-target': "'WorkspacesService.CreateUpdatedWorkspaceImage'",
    }),
  ),
  sValidator('json', CreateUpdatedWorkspaceImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
