import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ListMonitoringAlertHistoryResponseSchema,
  ListMonitoringAlertHistoryRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListMonitoringAlertHistoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringAlertHistory',
  describeRoute({
    operationId: 'ListMonitoringAlertHistory',
    description: 'Gets a list of past alerts in a model monitoring schedule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListMonitoringAlertHistoryResponseSchema) },
        },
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
      'x-amz-target': "'SageMaker.ListMonitoringAlertHistory'",
    }),
  ),
  validator('json', ListMonitoringAlertHistoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
