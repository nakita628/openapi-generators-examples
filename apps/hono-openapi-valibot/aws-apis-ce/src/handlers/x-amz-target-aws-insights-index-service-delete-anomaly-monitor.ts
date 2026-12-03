import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  UnknownMonitorExceptionSchema,
  DeleteAnomalyMonitorResponseSchema,
  DeleteAnomalyMonitorRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceDeleteAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
  describeRoute({
    operationId: 'DeleteAnomalyMonitor',
    description: 'Deletes a cost anomaly monitor. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteAnomalyMonitorResponseSchema) } },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSInsightsIndexService.DeleteAnomalyMonitor'),
    }),
  ),
  validator('json', DeleteAnomalyMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
