import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TestMetricFilterResponseSchema,
  TestMetricFilterRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328TestMetricFilterHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.TestMetricFilter',
  describeRoute({
    operationId: 'TestMetricFilter',
    description:
      'Tests the filter pattern of a metric filter against a sample of log event messages. You can use this operation to validate the correctness of a metric filter pattern.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TestMetricFilterResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      'x-amz-target': "'Logs_20140328.TestMetricFilter'",
    }),
  ),
  validator('json', TestMetricFilterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
