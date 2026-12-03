import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionTaskInvocationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'",
      }),
    ),
    sValidator('json', DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
