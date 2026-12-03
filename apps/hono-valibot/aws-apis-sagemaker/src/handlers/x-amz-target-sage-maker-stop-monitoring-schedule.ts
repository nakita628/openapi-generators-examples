import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StopMonitoringScheduleRequestSchema } from '../components'

export const xAmzTargetSageMakerStopMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopMonitoringSchedule',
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
      'x-amz-target': v.literal('SageMaker.StopMonitoringSchedule'),
    }),
  ),
  sValidator('json', StopMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
