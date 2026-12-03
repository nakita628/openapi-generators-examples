import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListBlueprintsRequestSchema } from '../components'

export const xAmzTargetAwsGlueListBlueprintsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListBlueprints',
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
      'x-amz-target': "'AWSGlue.ListBlueprints'",
    }),
  ),
  sValidator('json', ListBlueprintsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
