import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListMonitoringExecutionsResponseSchema,
  ListMonitoringExecutionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListMonitoringExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringExecutions',
  describeRoute({
    operationId: 'ListMonitoringExecutions',
    description: 'Returns list of all monitoring job executions.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListMonitoringExecutionsResponseSchema) },
        },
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
      'x-amz-target': z.literal('SageMaker.ListMonitoringExecutions'),
    }),
  ),
  validator('json', ListMonitoringExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
