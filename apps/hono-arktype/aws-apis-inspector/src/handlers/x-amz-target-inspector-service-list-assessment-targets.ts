import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAssessmentTargetsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceListAssessmentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListAssessmentTargets',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'InspectorService.ListAssessmentTargets'",
    }),
  ),
  sValidator('json', ListAssessmentTargetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
