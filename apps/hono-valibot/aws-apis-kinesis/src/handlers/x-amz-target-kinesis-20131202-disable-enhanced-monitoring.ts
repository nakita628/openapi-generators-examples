import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DisableEnhancedMonitoringInputSchema } from '../components'

export const xAmzTargetKinesis20131202DisableEnhancedMonitoringHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring',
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
      'x-amz-target': v.literal('Kinesis_20131202.DisableEnhancedMonitoring'),
    }),
  ),
  sValidator('json', DisableEnhancedMonitoringInputSchema),
  (c) => { throw new Error('Not implemented') },
)
