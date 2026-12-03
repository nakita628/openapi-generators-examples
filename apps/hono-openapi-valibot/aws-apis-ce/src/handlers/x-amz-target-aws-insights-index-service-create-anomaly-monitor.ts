import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateAnomalyMonitorResponseSchema,
  CreateAnomalyMonitorRequestSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceCreateAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
  describeRoute({
    operationId: 'CreateAnomalyMonitor',
    description:
      'Creates a new cost anomaly detection monitor with the requested type and monitor specification. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateAnomalyMonitorResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSInsightsIndexService.CreateAnomalyMonitor'),
    }),
  ),
  validator('json', CreateAnomalyMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
