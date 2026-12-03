import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.GetAnomalyMonitors'),
    }),
  ),
  validator('json', GetAnomalyMonitorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
