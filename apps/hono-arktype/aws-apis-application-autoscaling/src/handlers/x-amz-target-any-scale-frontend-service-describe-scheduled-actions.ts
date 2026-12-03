import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeScheduledActionsRequestSchema } from '../components'

export const xAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions',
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
      'x-amz-target': "'AnyScaleFrontendService.DescribeScheduledActions'",
    }),
  ),
  sValidator('json', DescribeScheduledActionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
