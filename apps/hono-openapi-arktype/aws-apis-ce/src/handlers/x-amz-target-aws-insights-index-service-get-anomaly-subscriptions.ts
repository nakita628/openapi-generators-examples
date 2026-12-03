import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  UnknownSubscriptionExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetAnomalySubscriptionsResponseSchema,
  GetAnomalySubscriptionsRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetAnomalySubscriptionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
  describeRoute({
    operationId: 'GetAnomalySubscriptions',
    description:
      'Retrieves the cost anomaly subscription objects for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetAnomalySubscriptionsResponseSchema) },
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
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': "'AWSInsightsIndexService.GetAnomalySubscriptions'",
    }),
  ),
  validator('json', GetAnomalySubscriptionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
