import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  UnknownMonitorExceptionSchema,
  UpdateAnomalyMonitorResponseSchema,
  UpdateAnomalyMonitorRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceUpdateAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor',
  describeRoute({
    operationId: 'UpdateAnomalyMonitor',
    description:
      "Updates an existing cost anomaly monitor. The changes made are applied going forward, and doesn't change anomalies detected in the past. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateAnomalyMonitorResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'UnknownMonitorException',
        content: { 'application/json': { schema: resolver(UnknownMonitorExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSInsightsIndexService.UpdateAnomalyMonitor'),
    }),
  ),
  validator('json', UpdateAnomalyMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
