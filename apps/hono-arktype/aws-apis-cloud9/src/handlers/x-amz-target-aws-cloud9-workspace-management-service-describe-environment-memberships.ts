import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEnvironmentMembershipsRequestSchema } from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships'",
      }),
    ),
    sValidator('json', DescribeEnvironmentMembershipsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
