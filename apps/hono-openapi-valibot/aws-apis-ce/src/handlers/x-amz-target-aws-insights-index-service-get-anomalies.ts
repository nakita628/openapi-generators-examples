import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  GetAnomaliesResponseSchema,
  GetAnomaliesRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetAnomaliesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalies',
  describeRoute({
    operationId: 'GetAnomalies',
    description:
      "Retrieves all of the cost anomalies detected on your account during the time period that's specified by the <code>DateInterval</code> object. Anomalies are available for up to 90 days.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAnomaliesResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSInsightsIndexService.GetAnomalies'),
    }),
  ),
  validator('json', GetAnomaliesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
