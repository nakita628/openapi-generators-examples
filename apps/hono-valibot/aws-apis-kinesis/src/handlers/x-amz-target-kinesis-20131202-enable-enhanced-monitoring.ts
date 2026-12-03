import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EnableEnhancedMonitoringInputSchema } from '../components'

export const xAmzTargetKinesis20131202EnableEnhancedMonitoringHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring',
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
      'x-amz-target': v.literal('Kinesis_20131202.EnableEnhancedMonitoring'),
    }),
  ),
  sValidator('json', EnableEnhancedMonitoringInputSchema),
  (c) => { throw new Error('Not implemented') },
)
