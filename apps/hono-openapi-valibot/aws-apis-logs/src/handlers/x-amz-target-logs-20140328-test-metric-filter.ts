import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Logs_20140328.TestMetricFilter'),
    }),
  ),
  validator('json', TestMetricFilterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
