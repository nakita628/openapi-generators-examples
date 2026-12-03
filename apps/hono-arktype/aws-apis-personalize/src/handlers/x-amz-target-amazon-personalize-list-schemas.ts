import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListSchemasRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeListSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListSchemas',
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
      'x-amz-target': "'AmazonPersonalize.ListSchemas'",
    }),
  ),
  sValidator('json', ListSchemasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
