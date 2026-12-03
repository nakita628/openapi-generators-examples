import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeConformancePackComplianceRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConformancePackComplianceHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance',
    sValidator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'StarlingDoveService.DescribeConformancePackCompliance'",
      }),
    ),
    sValidator('json', DescribeConformancePackComplianceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
