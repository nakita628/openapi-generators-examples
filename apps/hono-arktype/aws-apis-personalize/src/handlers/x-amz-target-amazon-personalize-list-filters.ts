import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListFiltersRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeListFiltersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListFilters',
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
      'x-amz-target': "'AmazonPersonalize.ListFilters'",
    }),
  ),
  sValidator('json', ListFiltersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
