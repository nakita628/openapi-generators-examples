import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeWorkspaceSnapshotsRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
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
      'x-amz-target': "'WorkspacesService.DescribeWorkspaceSnapshots'",
    }),
  ),
  sValidator('json', DescribeWorkspaceSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
