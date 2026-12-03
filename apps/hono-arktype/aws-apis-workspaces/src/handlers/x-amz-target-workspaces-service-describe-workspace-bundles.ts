import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeWorkspaceBundlesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceBundlesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
  sValidator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'WorkspacesService.DescribeWorkspaceBundles'",
    }),
  ),
  sValidator('json', DescribeWorkspaceBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
