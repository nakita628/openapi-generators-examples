import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.UpdateAnomalySubscription'),
    }),
  ),
  validator('json', UpdateAnomalySubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
