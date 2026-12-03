import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  DeleteAnomalySubscriptionResponseSchema,
  DeleteAnomalySubscriptionRequestSchema,
  UnknownSubscriptionExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceDeleteAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
  describeRoute({
    operationId: 'DeleteAnomalySubscription',
    description: 'Deletes a cost anomaly subscription. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteAnomalySubscriptionResponseSchema) },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'UnknownSubscriptionException',
        content: { 'application/json': { schema: resolver(UnknownSubscriptionExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.DeleteAnomalySubscription'",
    }),
  ),
  validator('json', DeleteAnomalySubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
