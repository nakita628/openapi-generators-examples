import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListExclusionsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceListExclusionsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListExclusions',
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
      'x-amz-target': "'InspectorService.ListExclusions'",
    }),
  ),
  sValidator('json', ListExclusionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
