import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAnomalySubscriptionRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceCreateAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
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
      'x-amz-target': "'AWSInsightsIndexService.CreateAnomalySubscription'",
    }),
  ),
  sValidator('json', CreateAnomalySubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
