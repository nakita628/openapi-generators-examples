import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  UnknownMonitorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetAnomalyMonitorsResponseSchema,
  GetAnomalyMonitorsRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetAnomalyMonitorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors',
  describeRoute({
    operationId: 'GetAnomalyMonitors',
    description:
      'Retrieves the cost anomaly monitor definitions for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAnomalyMonitorsResponseSchema) } },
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
      'x-amz-target': v.literal('AWSInsightsIndexService.GetAnomalyMonitors'),
    }),
  ),
  validator('json', GetAnomalyMonitorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
