import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SearchTablesRequestSchema } from '../components'

export const xAmzTargetAwsGlueSearchTablesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.SearchTables',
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
      'x-amz-target': "'AWSGlue.SearchTables'",
    }),
  ),
  sValidator('json', SearchTablesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
