import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAssessmentTargetsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceDescribeAssessmentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentTargets',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'InspectorService.DescribeAssessmentTargets'",
    }),
  ),
  sValidator('json', DescribeAssessmentTargetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
