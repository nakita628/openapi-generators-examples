import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAssessmentTemplatesRequestSchema } from '../components'

export const xAmzTargetInspectorServiceDescribeAssessmentTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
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
      'x-amz-target': "'InspectorService.DescribeAssessmentTemplates'",
    }),
  ),
  sValidator('json', DescribeAssessmentTemplatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
