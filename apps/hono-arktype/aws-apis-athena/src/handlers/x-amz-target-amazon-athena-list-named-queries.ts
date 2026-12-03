import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListNamedQueriesInputSchema } from '../components'

export const xAmzTargetAmazonAthenaListNamedQueriesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListNamedQueries',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonAthena.ListNamedQueries'",
    }),
  ),
  sValidator('json', ListNamedQueriesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
