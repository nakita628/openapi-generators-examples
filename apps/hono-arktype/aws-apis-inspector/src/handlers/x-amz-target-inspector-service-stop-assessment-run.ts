import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopAssessmentRunRequestSchema } from '../components'

export const xAmzTargetInspectorServiceStopAssessmentRunHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.StopAssessmentRun',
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
      'x-amz-target': "'InspectorService.StopAssessmentRun'",
    }),
  ),
  sValidator('json', StopAssessmentRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
