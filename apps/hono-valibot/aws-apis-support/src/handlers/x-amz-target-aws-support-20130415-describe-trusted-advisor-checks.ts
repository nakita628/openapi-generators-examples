import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeTrustedAdvisorChecksRequestSchema } from '../components'

export const xAmzTargetAwsSupport20130415DescribeTrustedAdvisorChecksHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks',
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
      'x-amz-target': v.literal('AWSSupport_20130415.DescribeTrustedAdvisorChecks'),
    }),
  ),
  sValidator('json', DescribeTrustedAdvisorChecksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
