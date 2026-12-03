import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeAssessmentTargetsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceDescribeAssessmentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentTargets',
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
      'x-amz-target': v.literal('InspectorService.DescribeAssessmentTargets'),
    }),
  ),
  sValidator('json', DescribeAssessmentTargetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
