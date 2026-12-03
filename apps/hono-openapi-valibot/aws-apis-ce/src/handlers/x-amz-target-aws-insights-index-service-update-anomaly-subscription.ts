import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  UnknownMonitorExceptionSchema,
  UnknownSubscriptionExceptionSchema,
  UpdateAnomalySubscriptionResponseSchema,
  UpdateAnomalySubscriptionRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceUpdateAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
  describeRoute({
    operationId: 'UpdateAnomalySubscription',
    description: 'Updates an existing cost anomaly monitor subscription. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateAnomalySubscriptionResponseSchema) },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'UnknownMonitorException',
        content: { 'application/json': { schema: resolver(UnknownMonitorExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('AWSInsightsIndexService.UpdateAnomalySubscription'),
    }),
  ),
  validator('json', UpdateAnomalySubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
