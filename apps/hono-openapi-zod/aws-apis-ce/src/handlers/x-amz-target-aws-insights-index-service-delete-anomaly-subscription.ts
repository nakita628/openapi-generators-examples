import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.DeleteAnomalySubscription'),
    }),
  ),
  validator('json', DeleteAnomalySubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
