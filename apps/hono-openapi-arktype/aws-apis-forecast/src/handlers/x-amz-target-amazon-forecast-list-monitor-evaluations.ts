import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListMonitorEvaluationsResponseSchema,
  ListMonitorEvaluationsRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastListMonitorEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListMonitorEvaluations',
  describeRoute({
    operationId: 'ListMonitorEvaluations',
    description:
      '<p>Returns a list of the monitoring evaluation results and predictor events collected by the monitor resource during different windows of time.</p> <p>For information about monitoring see <a>predictor-monitoring</a>. For more information about retrieving monitoring results see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListMonitorEvaluationsResponseSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AmazonForecast.ListMonitorEvaluations'",
    }),
  ),
  validator('json', ListMonitorEvaluationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
