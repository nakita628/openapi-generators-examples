import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListRulesPackagesRequestSchema } from '../components'

export const xAmzTargetInspectorServiceListRulesPackagesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListRulesPackages',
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
      'x-amz-target': "'InspectorService.ListRulesPackages'",
    }),
  ),
  sValidator('json', ListRulesPackagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
