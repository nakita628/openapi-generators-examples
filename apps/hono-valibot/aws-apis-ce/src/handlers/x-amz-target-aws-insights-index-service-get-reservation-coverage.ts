import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetReservationCoverageRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetReservationCoverageHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage',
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
      'x-amz-target': v.literal('AWSInsightsIndexService.GetReservationCoverage'),
    }),
  ),
  sValidator('json', GetReservationCoverageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
