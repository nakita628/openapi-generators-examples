import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteEmailMonitoringConfigurationRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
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
      'x-amz-target': "'WorkMailService.DeleteEmailMonitoringConfiguration'",
    }),
  ),
  sValidator('json', DeleteEmailMonitoringConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
