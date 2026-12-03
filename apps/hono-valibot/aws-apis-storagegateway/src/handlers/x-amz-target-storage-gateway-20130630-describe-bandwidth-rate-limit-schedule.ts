import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeBandwidthRateLimitScheduleInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule',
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
        'x-amz-target': v.literal('StorageGateway_20130630.DescribeBandwidthRateLimitSchedule'),
      }),
    ),
    sValidator('json', DescribeBandwidthRateLimitScheduleInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
