import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ListMonitoringAlertsResponseSchema,
  ListMonitoringAlertsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListMonitoringAlertsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringAlerts',
  describeRoute({
    operationId: 'ListMonitoringAlerts',
    description: 'Gets the alerts for a single monitoring schedule.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListMonitoringAlertsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListMonitoringAlerts'),
    }),
  ),
  validator('json', ListMonitoringAlertsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
