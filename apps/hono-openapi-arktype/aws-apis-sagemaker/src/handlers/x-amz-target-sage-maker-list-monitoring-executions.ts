import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListMonitoringExecutions'",
    }),
  ),
  validator('json', ListMonitoringExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
