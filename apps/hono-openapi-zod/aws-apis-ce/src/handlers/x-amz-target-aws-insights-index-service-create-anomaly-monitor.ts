import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.CreateAnomalyMonitor'),
    }),
  ),
  validator('json', CreateAnomalyMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
