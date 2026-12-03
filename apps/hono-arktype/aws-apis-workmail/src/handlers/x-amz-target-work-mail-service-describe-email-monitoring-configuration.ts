import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEmailMonitoringConfigurationRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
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
      'x-amz-target': "'WorkMailService.DescribeEmailMonitoringConfiguration'",
    }),
  ),
  sValidator('json', DescribeEmailMonitoringConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
