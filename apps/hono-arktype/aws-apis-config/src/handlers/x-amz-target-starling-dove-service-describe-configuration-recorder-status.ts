import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeConfigurationRecorderStatusRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus',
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
        'x-amz-target': "'StarlingDoveService.DescribeConfigurationRecorderStatus'",
      }),
    ),
    sValidator('json', DescribeConfigurationRecorderStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
