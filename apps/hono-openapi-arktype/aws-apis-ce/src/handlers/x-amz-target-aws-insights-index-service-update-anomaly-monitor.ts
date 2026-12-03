import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.UpdateAnomalyMonitor'",
    }),
  ),
  validator('json', UpdateAnomalyMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
