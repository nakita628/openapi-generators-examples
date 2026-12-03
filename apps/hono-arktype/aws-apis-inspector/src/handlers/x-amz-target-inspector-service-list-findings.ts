import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListFindingsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceListFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListFindings',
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
      'x-amz-target': "'InspectorService.ListFindings'",
    }),
  ),
  sValidator('json', ListFindingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
