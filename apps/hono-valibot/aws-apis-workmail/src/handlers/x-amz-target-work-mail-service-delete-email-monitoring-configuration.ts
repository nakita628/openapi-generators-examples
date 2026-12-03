import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteEmailMonitoringConfigurationRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkMailService.DeleteEmailMonitoringConfiguration'),
    }),
  ),
  sValidator('json', DeleteEmailMonitoringConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
