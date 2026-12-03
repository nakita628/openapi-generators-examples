import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAffectedEntitiesForOrganizationRequestSchema } from '../components'

export const xAmzTargetAwsHealth20160804DescribeAffectedEntitiesForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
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
        'x-amz-target': "'AWSHealth_20160804.DescribeAffectedEntitiesForOrganization'",
      }),
    ),
    sValidator('json', DescribeAffectedEntitiesForOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
