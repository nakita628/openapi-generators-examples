import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSInsightsIndexService.DeleteAnomalySubscription'),
    }),
  ),
  validator('json', DeleteAnomalySubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
