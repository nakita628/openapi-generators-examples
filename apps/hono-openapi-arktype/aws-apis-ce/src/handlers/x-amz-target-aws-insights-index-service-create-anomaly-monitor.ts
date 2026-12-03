import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.CreateAnomalyMonitor'",
    }),
  ),
  validator('json', CreateAnomalyMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
