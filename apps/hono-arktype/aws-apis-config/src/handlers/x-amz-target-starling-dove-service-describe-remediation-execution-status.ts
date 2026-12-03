import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeRemediationExecutionStatusRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus',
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
        'x-amz-target': "'StarlingDoveService.DescribeRemediationExecutionStatus'",
      }),
    ),
    sValidator('json', DescribeRemediationExecutionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
