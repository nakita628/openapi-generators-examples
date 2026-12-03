import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTriggersRequestSchema } from '../components'

export const xAmzTargetAwsGlueListTriggersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListTriggers',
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
      'x-amz-target': "'AWSGlue.ListTriggers'",
    }),
  ),
  sValidator('json', ListTriggersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
