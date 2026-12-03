import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListQueryExecutionsInputSchema } from '../components'

export const xAmzTargetAmazonAthenaListQueryExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListQueryExecutions',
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
      'x-amz-target': "'AmazonAthena.ListQueryExecutions'",
    }),
  ),
  sValidator('json', ListQueryExecutionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
