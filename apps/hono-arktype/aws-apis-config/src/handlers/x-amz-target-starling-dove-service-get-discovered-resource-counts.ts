import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDiscoveredResourceCountsRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts',
  sValidator('query', type({ 'limit?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'StarlingDoveService.GetDiscoveredResourceCounts'",
    }),
  ),
  sValidator('json', GetDiscoveredResourceCountsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
