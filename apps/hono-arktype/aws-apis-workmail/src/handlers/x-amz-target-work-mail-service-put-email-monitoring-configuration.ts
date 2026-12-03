import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutEmailMonitoringConfigurationRequestSchema } from '../components'

export const xAmzTargetWorkMailServicePutEmailMonitoringConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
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
      'x-amz-target': "'WorkMailService.PutEmailMonitoringConfiguration'",
    }),
  ),
  sValidator('json', PutEmailMonitoringConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
