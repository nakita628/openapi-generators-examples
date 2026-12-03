import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListMonitoringAlertHistory'),
    }),
  ),
  validator('json', ListMonitoringAlertHistoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
