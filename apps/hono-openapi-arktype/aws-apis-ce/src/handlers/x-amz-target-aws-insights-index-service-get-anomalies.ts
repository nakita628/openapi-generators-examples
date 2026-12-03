import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetAnomalies'",
    }),
  ),
  validator('json', GetAnomaliesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
