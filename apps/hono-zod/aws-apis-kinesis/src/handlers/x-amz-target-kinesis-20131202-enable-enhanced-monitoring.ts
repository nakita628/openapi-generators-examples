import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EnableEnhancedMonitoringInputSchema } from '../components'

export const xAmzTargetKinesis20131202EnableEnhancedMonitoringHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Kinesis_20131202.EnableEnhancedMonitoring'),
    }),
  ),
  sValidator('json', EnableEnhancedMonitoringInputSchema),
  (c) => { throw new Error('Not implemented') },
)
