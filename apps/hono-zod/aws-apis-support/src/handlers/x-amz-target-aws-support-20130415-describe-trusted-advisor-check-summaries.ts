import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeTrustedAdvisorCheckSummariesRequestSchema } from '../components'

export const xAmzTargetAwsSupport20130415DescribeTrustedAdvisorCheckSummariesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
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
        'x-amz-target': z.literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries'),
      }),
    ),
    sValidator('json', DescribeTrustedAdvisorCheckSummariesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
