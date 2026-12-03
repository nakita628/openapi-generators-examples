import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListMonitoringAlerts'",
    }),
  ),
  validator('json', ListMonitoringAlertsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
